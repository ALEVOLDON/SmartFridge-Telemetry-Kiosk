"""Regression tests for security, reliability, and performance hardening fixes."""

import sqlite3
import unittest
from unittest.mock import MagicMock, patch

import auto_monitor
from gemini_ai import GeminiFridgeAdvisor
from telegram_bot import FridgeTelegramBot


class TestGeminiHeaderAuthAndSanitization(unittest.TestCase):
    def test_api_key_sent_in_header_not_url(self):
        advisor = GeminiFridgeAdvisor(api_key="SUPER_SECRET_KEY_123", enabled=True, model="gemini-flash-latest")
        mock_resp = MagicMock()
        mock_resp.json.return_value = {
            "candidates": [{"content": {"parts": [{"text": "OK"}]}}]
        }
        with patch("gemini_ai.requests.post", return_value=mock_resp) as mock_post:
            res = advisor._call_api("gemini-flash-latest", {"contents": []})
            self.assertIn("candidates", res)
            called_url = mock_post.call_args[0][0]
            called_headers = mock_post.call_args[1]["headers"]
            self.assertNotIn("SUPER_SECRET_KEY_123", called_url)
            self.assertNotIn("?key=", called_url)
            self.assertEqual(called_headers.get("x-goog-api-key"), "SUPER_SECRET_KEY_123")

    def test_error_logs_never_leak_api_key(self):
        advisor = GeminiFridgeAdvisor(api_key="SECRET_TOKEN_XYZ", enabled=True, model="gemini-flash-latest")
        with patch.object(advisor, "_call_api", side_effect=RuntimeError("HTTPError for key=SECRET_TOKEN_XYZ")):
            with self.assertLogs("gemini_ai", level="WARNING") as cm:
                reply = advisor.ask_expert("Тест")
        self.assertIn("временно недоступен", reply)
        joined_logs = "\n".join(cm.output)
        self.assertNotIn("SECRET_TOKEN_XYZ", joined_logs)


class TestTelegramHardening(unittest.TestCase):
    def test_html_parse_error_falls_back_to_plain_text(self):
        bot = FridgeTelegramBot(token="123456:ABCDEF_SECRET", chat_id="1001", enabled=True)
        calls = []

        def fake_api(method, payload=None, timeout=10):
            calls.append((method, dict(payload or {})))
            if len(calls) == 1:
                bot.last_error_desc = "Bad Request: can't parse entities: Unsupported start tag"
                return None
            bot.last_error_desc = ""
            return {"ok": True, "result": {"message_id": 42}}

        with patch.object(bot, "_api_call", side_effect=fake_api):
            ok = bot.send_message("Температура < -18°C и > -22°C", chat_id="1001")

        self.assertTrue(ok)
        self.assertEqual(len(calls), 2)
        self.assertEqual(calls[0][1].get("parse_mode"), "HTML")
        self.assertNotIn("parse_mode", calls[1][1])

    def test_token_masked_in_last_error_desc(self):
        bot = FridgeTelegramBot(token="999999:VERY_SECRET_BOT_TOKEN", chat_id="1001", enabled=True)
        with patch("telegram_bot.requests.post", side_effect=RuntimeError("Connection failed to https://api.telegram.org/bot999999:VERY_SECRET_BOT_TOKEN/sendMessage")):
            res = bot._api_call("sendMessage", {"chat_id": "1001", "text": "hi"})
        self.assertIsNone(res)
        self.assertNotIn("VERY_SECRET_BOT_TOKEN", bot.last_error_desc)


class TestAutoMonitorHardening(unittest.TestCase):
    def test_lan_only_credentials_accepted(self):
        self.assertTrue(auto_monitor._has_tuya_credentials({"device_id": "dev1", "local_key": "loc1"}))
        self.assertTrue(auto_monitor._has_tuya_credentials({"device_id": "dev1", "api_key": "k", "api_secret": "s"}))
        self.assertFalse(auto_monitor._has_tuya_credentials({"device_id": "dev1"}))
        self.assertFalse(auto_monitor._has_tuya_credentials({"local_key": "loc1"}))

    def test_schema_creates_measurements_timestamp_index(self):
        conn = sqlite3.connect(":memory:")
        auto_monitor._ensure_schema(conn)
        indexes = {
            row[0]
            for row in conn.execute("SELECT name FROM sqlite_master WHERE type='index'").fetchall()
        }
        conn.close()
        self.assertIn("idx_measurements_timestamp", indexes)
        self.assertIn("idx_blackouts_end_time", indexes)

    def test_custom_tariff_does_not_poison_analytics_cache(self):
        client = auto_monitor.app.test_client()
        auto_monitor.invalidate_history_cache()

        res_default_1 = client.get("/api/analytics", environ_base={"REMOTE_ADDR": "127.0.0.1"})
        self.assertEqual(res_default_1.status_code, 200)
        default_tariff = res_default_1.get_json()["energy"]["tariff"]

        res_custom = client.get("/api/analytics?tariff=99.5&currency=USD", environ_base={"REMOTE_ADDR": "127.0.0.1"})
        self.assertEqual(res_custom.status_code, 200)
        custom_data = res_custom.get_json()
        self.assertEqual(custom_data["energy"]["tariff"], 99.5)
        self.assertEqual(custom_data["energy"]["currency"], "USD")

        res_default_2 = client.get("/api/analytics", environ_base={"REMOTE_ADDR": "127.0.0.1"})
        self.assertEqual(res_default_2.status_code, 200)
        self.assertEqual(res_default_2.get_json()["energy"]["tariff"], default_tariff)


if __name__ == "__main__":
    unittest.main()

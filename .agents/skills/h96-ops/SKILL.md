---
name: h96-ops
description: >-
  Use this skill when the user wants to check, deploy, restart, inspect logs,
  back up the database, troubleshoot Ethernet/SSH/ADB, or recover config.json
  on the 24/7 H96 Max Android TV Box server (Termux).
---

# H96 Max Server Operations Runbook

## Host & Paths

Read the actual `<H96_IP>` (`BOX_IP`) and `<H96_USER>` from the local git-ignored `lan.env` (or `scripts/last_server_ip.txt` / `scripts/find_fridge.py`). Never hardcode or commit personal host addresses in public docs.

- **SSH:** `<H96_USER>@<H96_IP>` (port `8022`)
- **ADB:** `<H96_IP>:5555`
- **HTTP API / UI:** `http://<H96_IP>:8088`
- **Remote project dir:** `/data/data/com.termux/files/home/Samsung_RT34MB_Monitor` (`~/Samsung_RT34MB_Monitor`)
- **Remote log:** `~/Samsung_RT34MB_Monitor/monitor.log` (rotates at 2 MB to `monitor.log.1`)
- **Boot scripts:** `scripts/h96_start_fridge.sh`, `scripts/h96_start_services.sh`, `scripts/h96_keep_eth_ip.sh`

## Safety Rules

- **Never overwrite secrets or live data** (`config.json`, `lan.env`, `fridge_data.db`) during routine code deploys.
- **Never print real credentials** from `config.json` or `lan.env`.
- Before schema migrations or risky restarts, pull a fresh backup of `fridge_data.db` into `data_backups/`.

## Common Procedures

### 1. Discover Host & Check Health

```powershell
# Find server IP on the local LAN if IP changed
python scripts/find_fridge.py

# Probe SSH and process status
ssh -p 8022 -o ConnectTimeout=3 <H96_USER>@<H96_IP> "pgrep -af auto_monitor.py; tail -n 30 ~/Samsung_RT34MB_Monitor/monitor.log"

# Verify HTTP API
curl -s http://<H96_IP>:8088/api/status
```

### 2. Back Up Live Database

```powershell
scp -P 8022 <H96_USER>@<H96_IP>:~/Samsung_RT34MB_Monitor/fridge_data.db data_backups/h96_live_data.db
```

### 3. Deploy Code & Restart Monitor

For a full versioned release, use the `release` skill (`python scripts/bump_version.py --sync --deploy`).
For targeted hotfix files:

```powershell
scp -P 8022 auto_monitor.py fridge_logic.py <H96_USER>@<H96_IP>:~/Samsung_RT34MB_Monitor/
scp -P 8022 static/index.html static/ipad.html <H96_USER>@<H96_IP>:~/Samsung_RT34MB_Monitor/static/
```

Trigger a clean restart (the supervisor loop in `scripts/h96_start_fridge.sh` respawns `auto_monitor.py` within 10 seconds):

```powershell
ssh -p 8022 <H96_USER>@<H96_IP> "pkill -f 'auto_monitor.py'"
```

### 4. Recover Corrupted `config.json` After Hard Blackout (ADB)

```powershell
adb connect <H96_IP>:5555
adb -s <H96_IP>:5555 push config.json /sdcard/config.json
adb -s <H96_IP>:5555 shell "su 0 cp /sdcard/config.json /data/data/com.termux/files/home/Samsung_RT34MB_Monitor/config.json && su 0 chmod 600 /data/data/com.termux/files/home/Samsung_RT34MB_Monitor/config.json && su 0 rm -f /sdcard/config.json"
```

Then restart `auto_monitor.py` via SSH (or reboot Termux:Boot) and verify `/api/status`.

### 5. Fix Ethernet IP / VPN Routing / Port 8088

If H96 Max loses its static LAN IP or becomes unreachable while a VPN (`tun0`) is active:

```powershell
ssh -p 8022 <H96_USER>@<H96_IP> "su 0 sh ~/Samsung_RT34MB_Monitor/scripts/h96_keep_eth_ip.sh"
```

## Verification

After any deploy, restart, or recovery:
1. Confirm `pgrep -af auto_monitor.py` shows a running Python process.
2. Confirm `http://<H96_IP>:8088/api/status` returns valid JSON.
3. Inspect `tail -n 30 ~/Samsung_RT34MB_Monitor/monitor.log` for tracebacks or repeated errors.

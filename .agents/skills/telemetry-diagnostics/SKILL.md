---
name: telemetry-diagnostics
description: >-
  Use this skill when the user wants to analyze fridge_data.db (or backups),
  inspect cooling/defrost cycles, Duty Cycle (КРВ), voltage sags, blackouts,
  energy reconciliations, or generate a Word (.docx) diagnostic report.
---

# Telemetry Diagnostics & Reporting

## Reference Signatures (Samsung RT34MB)

Always interpret telemetry against the physical appliance baseline:

- **Cooling (Compressor `SK170K-T1U TS1`):** `130–145 W`, `0.85–1.05 A`, `cos(phi) ~ 0.60–0.75` (inductive).
- **Defrost (No Frost Heater, `TMDEX09UC1`):** `155–170 W` (flat ~`169 W`), `~0.73 A`, `cos(phi) ~ 1.00` (purely resistive). Runs every `8–10 h` of cooling for `15–25 min`; compressor is silent by design.
- **Idle:** `0 W`, `0 A`.
- **Relay & Stabilizer Context:** RUCELF SRW-16A `L = 150 V` is intentional because the voltage stabilizer sits *after* the relay. If Tuya Smart Plug is temporarily bypassed due to low mains (~170 V), expect absent live plug readings without treating the plug as broken.

## Database Schema (`fridge_data.db` / `data_backups/*.db`)

- `measurements(id, timestamp, power, voltage, current, is_running, mode, temp_freezer, temp_fridge)`
- `cycles(id, start_time, end_time, duration_sec, avg_power, avg_voltage, cycle_type)`
- `blackouts(id, start_time, end_time, duration_sec, food_safety_status)`
- `cloud_usage(day_date, calls_count)`
- `energy_reconciliations(id, date_str, local_kwh, cloud_kwh, delta_kwh, accuracy_pct, cloud_reports_count, reconciled_at, status)`

## Steps

### 1. Choose the Data Source

- **Live server:** Pull fresh telemetry from `http://<H96_IP>:8088/api/history` (read `<H96_IP>` from local `lan.env`) or back up `fridge_data.db` first (see `h96-ops` skill).
- **Local / Backup DB:** Query `fridge_data.db` or `data_backups/h96_live_data.db` in **read-only mode** (`file:fridge_data.db?mode=ro`, `uri=True`) so active writers are never disturbed.

### 2. Run Quick Diagnostic Queries

Use a short Python one-liner (avoid modifying the DB):

```powershell
python -c "
import sqlite3
conn = sqlite3.connect('file:fridge_data.db?mode=ro', uri=True)
cur = conn.cursor()
print('--- Recent cycles ---')
for row in cur.execute('SELECT start_time, end_time, duration_sec, avg_power, avg_voltage, cycle_type FROM cycles ORDER BY start_time DESC LIMIT 15'):
    print(row)
print('--- Voltage min/max (last 2000 rows) ---')
print(cur.execute('SELECT MIN(voltage), MAX(voltage), AVG(voltage) FROM (SELECT voltage FROM measurements WHERE voltage > 0 ORDER BY id DESC LIMIT 2000)').fetchone())
print('--- Recent blackouts ---')
for row in cur.execute('SELECT start_time, end_time, duration_sec, food_safety_status FROM blackouts ORDER BY start_time DESC LIMIT 5'):
    print(row)
"
```

### 3. Check Duty Cycle (КРВ) & Classification Logic

When anomalies appear in cycle boundaries or Duty Cycle, cross-check against the pure logic in `fridge_logic.py` and existing tests in `tests/test_fridge_logic.py` and `tests/test_reconciliation.py`.

### 4. Generate a `.docx` Diagnostic Report

```powershell
# From live H96 Max API (falls back to local SQLite if unreachable)
python scripts/generate_report.py --api http://<H96_IP>:8088 --limit 100 --out docs/Fridge_Diagnostic_Report.docx

# Strictly from a local/backup SQLite file
python scripts/generate_report.py --db data_backups/h96_live_data.db --api "" --limit 100 --out docs/Fridge_Diagnostic_Report.docx
```

## Verification

1. Confirm row counts and timestamp ranges match the period requested by the user (watch for stale local `fridge_data.db` vs live H96 Max DB).
2. If a `.docx` report was generated, confirm the output file exists, is non-empty, and reports the expected number of cycles in stdout.

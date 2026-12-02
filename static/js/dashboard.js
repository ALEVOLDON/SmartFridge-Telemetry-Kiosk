const UI_ICONS = {
        fsEnter: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>',
        fsExit: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/></svg>',
        bellOn: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" fill="currentColor" fill-opacity="0.2"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
        bellOff: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13.73 21a2 2 0 0 1-3.46 0"/><path d="M18.63 13A17.89 17.89 0 0 1 18 8"/><path d="M6.26 6.26A5.86 5.86 0 0 0 6 8c0 7-3 9-3 9h14"/><path d="M18 8a6 6 0 0 0-9.33-5"/><line x1="1" y1="1" x2="23" y2="23"/></svg>',
        spinner: '<svg class="ui-icon ui-icon-sm ui-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>',
        check: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="color:#10b981;"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
        error: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="color:#ef4444;"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
        bolt: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" fill="currentColor" fill-opacity="0.25"/></svg>',
        flame: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" fill="currentColor" fill-opacity="0.25"/></svg>',
        snowflake: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="2" y1="12" x2="22" y2="12"/><line x1="12" y1="2" x2="12" y2="22"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/><path d="m16 4-4 4-4-4"/><path d="m8 20 4-4 4 4"/></svg>',
        shield: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="color:#10b981;"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="currentColor" fill-opacity="0.22"/><path d="m9 12 2 2 4-4"/></svg>',
        warn: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="color:#f59e0b;"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" fill="currentColor" fill-opacity="0.22"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
        chartTag: '<svg class="ui-icon ui-icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
        sensorTag: '<svg class="ui-icon ui-icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1.3" fill="currentColor" stroke="none"/></svg>',
        lanCard: '<svg class="ui-icon ui-icon-xl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.86a10 10 0 0 1 14 0"/><path d="M8.5 16.43a5 5 0 0 1 7 0"/><circle cx="12" cy="20" r="1.8" fill="currentColor" stroke="none"/></svg>',
        cloudCard: '<svg class="ui-icon ui-icon-xl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" fill="currentColor" fill-opacity="0.22"/></svg>',
        healthOk: '<svg class="ui-icon ui-icon-xl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="currentColor" fill-opacity="0.22"/><path d="m9 12 2 2 4-4"/></svg>',
        healthLoad: '<svg class="ui-icon ui-icon-xl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.22"/><polyline points="12 7 12 12 15 15"/></svg>',
        healthDeep: '<svg class="ui-icon ui-icon-xl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" fill="currentColor" fill-opacity="0.22"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
        healthDefrost: '<svg class="ui-icon ui-icon-xl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" fill="currentColor" fill-opacity="0.25"/></svg>',
        healthAlert: '<svg class="ui-icon ui-icon-xl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" fill="currentColor" fill-opacity="0.25"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
        healthRest: '<svg class="ui-icon ui-icon-xl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="currentColor" fill-opacity="0.22"/><polyline points="9 12 11 14 15 10"/></svg>',
        healthDeepRest: '<svg class="ui-icon ui-icon-xl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.22"/><polyline points="12 7 12 12 15 15"/></svg>'
    };

function toggleFullScreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                alert('Полноэкранный режим: ' + err.message);
            });
            const btn = document.getElementById('fs-btn');
            if (btn) btn.innerHTML = UI_ICONS.fsExit + ' Свернуть';
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
                const btn = document.getElementById('fs-btn');
                if (btn) btn.innerHTML = UI_ICONS.fsEnter + ' На весь экран';
            }
        }
    }
    document.addEventListener('fullscreenchange', () => {
        const btn = document.getElementById('fs-btn');
        if (btn) btn.innerHTML = document.fullscreenElement ? (UI_ICONS.fsExit + ' Свернуть') : (UI_ICONS.fsEnter + ' На весь экран');
    });

    var splashDismissed = false;
    var splashTimeouts = [];
    var initialDataArrived = false;
    var allCyclesData = [];
    var fullArchiveCyclesData = null;
    var allBlackoutsData = [];
    var isArchiveLoading = false;
    var currentArchiveFilter = 'all';

    const ctx = document.getElementById('liveChart').getContext('2d');
    const liveChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: [],
            datasets: [
                { label: 'Мощность (Вт)', data: [], borderColor: '#3b82f6', backgroundColor: 'rgba(59, 130, 246, 0.1)', yAxisID: 'yP', fill: true, tension: 0.2 },
                { label: 'Напряжение (В)', data: [], borderColor: '#06b6d4', borderDash: [5, 5], yAxisID: 'yV', tension: 0.2 },
                { label: 'Морозилка °C (модель)', data: [], borderColor: '#38bdf8', borderDash: [2, 2], pointRadius: 0, yAxisID: 'yT', tension: 0.3 }
            ]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            scales: {
                x: { grid: { color: '#334155' }, ticks: { color: '#94a3b8' } },
                yP: { position: 'left', grid: { color: '#334155' }, ticks: { color: '#3b82f6' }, min: 0, suggestedMax: 150 },
                yV: { position: 'right', grid: { drawOnChartArea: false }, ticks: { color: '#06b6d4' }, min: 180, max: 240 },
                yT: { position: 'right', grid: { drawOnChartArea: false }, ticks: { color: '#38bdf8' }, min: -25, max: 10 }
            },
            plugins: { legend: { labels: { color: '#f8fafc' } } }
        }
    });

    function openSettings() {
        fetch('/api/config')
            .then(r => r.json())
            .then(cfg => {
                populateSettingsUI(cfg);
            })
            .catch(() => {
                populateSettingsUI({
                    api_region: 'eu',
                    api_key: 'demo_tuya_key_preview',
                    api_secret: '********************************',
                    device_id: 'bf429...demo',
                    temp_sensor_id: '',
                    telegram_bot_token: '',
                    telegram_chat_id: '',
                    telegram_enabled: false
                });
            });
    }

    function populateSettingsUI(cfg) {
        document.getElementById('cfg-region').value = cfg.api_region || 'eu';
        document.getElementById('cfg-key').value = cfg.api_key || '';
        document.getElementById('cfg-secret').value = cfg.api_secret || '';
        document.getElementById('cfg-device').value = cfg.device_id || '';
        document.getElementById('cfg-temp-sensor').value = cfg.temp_sensor_id || '';

        const tgToken = document.getElementById('cfg-tg-token');
        const tgChat = document.getElementById('cfg-tg-chat-id');
        const tgEn = document.getElementById('cfg-tg-enabled');
        const tgSt = document.getElementById('tg-test-status');
        if (tgToken) tgToken.value = cfg.telegram_bot_token || '';
        if (tgChat) tgChat.value = cfg.telegram_chat_id || '';
        if (tgEn) tgEn.checked = Boolean(cfg.telegram_enabled);
        if (tgSt) tgSt.style.display = 'none';

        const splashEn = document.getElementById('cfg-splash-enabled');
        if (splashEn) {
            splashEn.checked = localStorage.getItem('fridge_splash_enabled') !== 'false';
        }

        document.getElementById('settings-modal').style.display = 'flex';
    }

    function closeSettings() {
        document.getElementById('settings-modal').style.display = 'none';
    }

    function saveSettings() {
        const tgToken = document.getElementById('cfg-tg-token');
        const tgChat = document.getElementById('cfg-tg-chat-id');
        const tgEn = document.getElementById('cfg-tg-enabled');

        const splashEn = document.getElementById('cfg-splash-enabled');
        if (splashEn) {
            localStorage.setItem('fridge_splash_enabled', splashEn.checked ? 'true' : 'false');
        }

        const payload = {
            api_region: document.getElementById('cfg-region').value,
            api_key: document.getElementById('cfg-key').value,
            api_secret: document.getElementById('cfg-secret').value,
            device_id: document.getElementById('cfg-device').value,
            temp_sensor_id: document.getElementById('cfg-temp-sensor').value,
            telegram_bot_token: tgToken ? tgToken.value : '',
            telegram_chat_id: tgChat ? tgChat.value : '',
            telegram_enabled: tgEn ? tgEn.checked : false
        };
        fetch('/api/config', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(payload)
        }).then(() => {
            closeSettings();
            pollStatus();
        });
    }

    function testTelegram() {
        const stEl = document.getElementById('tg-test-status');
        if (stEl) {
            stEl.style.display = 'block';
            stEl.style.color = '#38bdf8';
            stEl.innerHTML = UI_ICONS.spinner + ' Отправка тестового сообщения...';
        }

        const tgToken = document.getElementById('cfg-tg-token');
        const tgChat = document.getElementById('cfg-tg-chat-id');
        const tgEn = document.getElementById('cfg-tg-enabled');

        const payload = {
            api_region: document.getElementById('cfg-region').value,
            api_key: document.getElementById('cfg-key').value,
            api_secret: document.getElementById('cfg-secret').value,
            device_id: document.getElementById('cfg-device').value,
            temp_sensor_id: document.getElementById('cfg-temp-sensor').value,
            telegram_bot_token: tgToken ? tgToken.value : '',
            telegram_chat_id: tgChat ? tgChat.value : '',
            telegram_enabled: tgEn ? tgEn.checked : false
        };

        fetch('/api/config', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(payload)
        }).then(() => {
            return fetch('/api/test_telegram', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({})
            });
        }).then(r => r.json())
        .then(res => {
            if (stEl) {
                if (res.success) {
                    stEl.style.color = '#10b981';
                    stEl.innerHTML = UI_ICONS.check + ' ' + escapeHTML(res.message || 'Сообщение доставлено в Telegram!');
                } else {
                    stEl.style.color = '#ef4444';
                    stEl.innerHTML = UI_ICONS.error + ' ' + escapeHTML(res.error || 'Ошибка отправки');
                }
            }
        }).catch(err => {
            if (stEl) {
                stEl.style.color = '#ef4444';
                stEl.innerHTML = UI_ICONS.error + ' Ошибка сети: ' + escapeHTML(err.message);
            }
        });
    }

    function testNotification() {
        // 1. Play chime sound directly on device
        playGentleChime();
        
        // 2. Trigger native Web Notification if supported
        if ('Notification' in window) {
            if (Notification.permission === 'granted') {
                try {
                    new Notification('Авто-Монитор: Samsung RT34MB', {
                        body: 'Тест связи: Звук и оповещения работают отлично!',
                        icon: '/static/icon-192.png'
                    });
                } catch(e) {}
            } else if (Notification.permission !== 'denied') {
                Notification.requestPermission().then(permission => {
                    if (permission === 'granted') {
                        try {
                            new Notification('Авто-Монитор: Samsung RT34MB', {
                                body: 'Оповещения активированы!',
                                icon: '/static/icon-192.png'
                            });
                        } catch(e) {}
                    }
                });
            }
        }
        
        alert('Звуковой сигнал колокольчика и тестовое оповещение успешно воспроизведены!');
    }

    function printReport() {
        closeMobileDrawer();
        closeArchiveModal();
        
        const executePrint = () => {
            const prevLimit = (typeof currentCyclesLimit !== 'undefined') ? currentCyclesLimit : 10;
            currentCyclesLimit = 'all';
            if (typeof renderMainCyclesTable === 'function') {
                renderMainCyclesTable(typeof fullArchiveCyclesData !== 'undefined' && fullArchiveCyclesData ? fullArchiveCyclesData : allCyclesData);
            }
            setTimeout(() => {
                window.print();
                setTimeout(() => {
                    currentCyclesLimit = prevLimit;
                    if (typeof renderMainCyclesTable === 'function') renderMainCyclesTable();
                }, 1000);
            }, 200);
        };

        if (typeof fullArchiveCyclesData !== 'undefined' && !fullArchiveCyclesData && !isGhPages && typeof loadFullArchive === 'function') {
            loadFullArchive(executePrint);
        } else {
            executePrint();
        }
    }

    function formatHm(sec) {
        sec = Math.max(0, parseInt(sec, 10) || 0);
        let totalMin = Math.round(sec / 60);
        if (totalMin < 1 && sec > 0) totalMin = 1;
        const h = Math.floor(totalMin / 60);
        const m = totalMin % 60;
        if (h > 0 && m > 0) return h + ' ч ' + m + ' мин';
        if (h > 0) return h + ' ч';
        return m + ' мин';
    }

    function formatSec(sec) {
        const h = String(Math.floor(sec / 3600)).padStart(2, '0');
        const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
        const s = String(sec % 60).padStart(2, '0');
        return `${h}:${m}:${s}`;
    }

    let failedPolls = 0;
    let isAutoScanning = false;
    let historyTick = 0;
    let lastStatus = null;
    let prevRunningState = null;
    let liveTimerSec = 0;
    let liveTimerMode = '';
    let serverOffline = false;

    let soundEnabled = true;
    try {
        if (localStorage.getItem('pc_sound_enabled') !== null) {
            soundEnabled = (localStorage.getItem('pc_sound_enabled') === 'true');
        }
    } catch(e) {}

    function playGentleChime() {
        if (!soundEnabled) return;
        try {
            const a = document.getElementById('pc-audio-player');
            if (a) {
                a.currentTime = 0;
                a.volume = 1.0;
                a.play().catch(() => {});
            }
        } catch(e) {}
    }

    function updateSoundButtonUI() {
        const btn = document.getElementById('pc-sound-btn');
        if (btn) {
            if (soundEnabled) {
                btn.innerHTML = UI_ICONS.bellOn + ' Звук: ВКЛ';
                btn.style.color = '#10b981';
                btn.style.borderColor = 'rgba(16,185,129,0.4)';
            } else {
                btn.innerHTML = UI_ICONS.bellOff + ' Звук: ВЫКЛ';
                btn.style.color = '#94a3b8';
                btn.style.borderColor = 'rgba(148,163,184,0.3)';
            }
        }
        syncDrawerSoundUI();
    }

    function syncDrawerSoundUI() {
        const icon = document.getElementById('drawer-sound-icon');
        const text = document.getElementById('drawer-sound-text');
        if (icon && text) {
            if (soundEnabled) {
                icon.innerHTML = UI_ICONS.bellOn;
                text.innerHTML = 'Звуковой сигнал: <strong style="color:#10b981;">ВКЛ</strong>';
            } else {
                icon.innerHTML = UI_ICONS.bellOff;
                text.innerHTML = 'Звуковой сигнал: <strong style="color:#94a3b8;">ВЫКЛ</strong>';
            }
        }
    }

    function openMobileDrawer() {
        syncDrawerSoundUI();
        const backdrop = document.getElementById('drawer-backdrop');
        const content = document.getElementById('drawer-content');
        if (backdrop && content) {
            backdrop.style.display = 'block';
            setTimeout(() => { content.classList.add('open'); }, 10);
        }
    }

    function closeMobileDrawer() {
        const backdrop = document.getElementById('drawer-backdrop');
        const content = document.getElementById('drawer-content');
        if (backdrop && content) {
            content.classList.remove('open');
            setTimeout(() => { backdrop.style.display = 'none'; }, 280);
        }
    }

    function togglePcSound() {
        soundEnabled = !soundEnabled;
        try {
            localStorage.setItem('pc_sound_enabled', String(soundEnabled));
        } catch(e) {}
        updateSoundButtonUI();
        if (soundEnabled) {
            playGentleChime();
        }
    }

    function syncLiveTimer(data) {
        if (!data) return;
        const isBlackout = (data.current_mode === 'blackout' || data.blackout_active);
        const isRun = (data.current_mode === 'defrost' || data.is_running);
        const mode = isBlackout ? 'blackout' : (isRun ? 'run' : 'rest');
        const srvSec = isBlackout ? (Number(data.blackout_duration_sec) || 0) : (isRun ? (Number(data.cycle_duration_sec) || 0) : (Number(data.rest_duration_sec) || 0));
        
        if (liveTimerMode !== mode) {
            liveTimerMode = mode;
            liveTimerSec = srvSec;
            renderLiveTimer();
        } else {
            // Only resync if local stopwatch diverged by more than 3 seconds
            if (Math.abs(liveTimerSec - srvSec) > 3) {
                liveTimerSec = srvSec;
                renderLiveTimer();
            }
        }
    }

    function renderLiveTimer() {
        const timerVal = document.getElementById('auto-timer');
        if (timerVal) {
            timerVal.innerText = formatSec(liveTimerSec);
        }
    }

    function tickLiveTimer() {
        if (lastStatus && !serverOffline) {
            liveTimerSec++;
            renderLiveTimer();
        }
    }

    function showServerOfflineState() {
        serverOffline = true;
        liveTimerMode = 'offline';
        const cloudDot = document.getElementById('cloud-dot');
        const cloudText = document.getElementById('cloud-text');
        if (cloudDot) cloudDot.className = 'dot dot-red';
        if (cloudText && !isAutoScanning) {
            cloudText.innerText = 'Нет связи с сервером H96 (возможно, отключено электричество)';
        }
        const livePower = document.getElementById('live-power');
        const liveVoltage = document.getElementById('live-voltage');
        const liveCurrent = document.getElementById('live-current');
        if (livePower) livePower.innerHTML = '0.0 <span class="unit">Вт</span>';
        if (liveVoltage) liveVoltage.innerHTML = '<span style="color:#ef4444;font-weight:bold;">0.0</span> <span class="unit" style="color:#ef4444;">В (НЕТ СВЯЗИ)</span>';
        if (liveCurrent) liveCurrent.innerHTML = '0.00 <span class="unit">А</span>';

        const desc = document.getElementById('live-state-desc');
        const cycleBox = document.getElementById('cycle-box-card');
        const timerTitle = document.getElementById('timer-title');
        const timerVal = document.getElementById('auto-timer');
        const verdictEl = document.getElementById('cycle-verdict');
        if (desc) {
            desc.innerHTML = '<span class="led-dot led-red"></span> НЕТ СВЯЗИ С СЕРВЕРОМ H96 (ВОЗМОЖНО, ОТКЛЮЧЁН СВЕТ)';
            desc.style.color = '#ef4444';
        }
        if (timerTitle) {
            timerTitle.innerHTML = UI_ICONS.bolt + ' НЕТ СВЯЗИ С СЕРВЕРОМ (ВОЗМОЖНО, БЛЭКАУТ)';
            timerTitle.style.color = '#ef4444';
        }
        if (timerVal) {
            timerVal.innerText = '--:--:--';
            timerVal.style.color = '#ef4444';
            timerVal.style.background = 'rgba(239, 68, 68, 0.14)';
            timerVal.style.borderColor = 'rgba(239, 68, 68, 0.45)';
            timerVal.style.textShadow = '0 0 12px rgba(239, 68, 68, 0.35)';
        }
        if (cycleBox) cycleBox.style.borderColor = 'rgba(239, 68, 68, 0.35)';
        if (verdictEl) {
            verdictEl.innerText = 'Сервер H96 не отвечает. Ожидание восстановления питания или сети...';
            verdictEl.style.color = '#fca5a5';
        }
    }

    function autoDiscoverNewIP() {
        if (isAutoScanning || window.location.protocol === 'file:') return;
        isAutoScanning = true;
        
        const cloudText = document.getElementById('cloud-text');
        if (cloudText) cloudText.innerHTML = UI_ICONS.bolt + ' Потеря связи. Автопоиск нового IP сервера в сети...';
        
        let found = false;
        const currentHost = window.location.hostname;
        let subnetPrefix = '192.168.0.';
        let currentLast = 1;
        const match = currentHost.match(/^(\d+\.\d+\.\d+)\.(\d+)$/);
        if (match) {
            subnetPrefix = match[1] + '.';
            currentLast = parseInt(match[2], 10) || 1;
        }
        
        const ordered = [];
        const seen = {};
        function addOctet(n) {
            if (n < 2 || n > 254 || seen[n] || n === currentLast) return;
            seen[n] = true;
            ordered.push(n);
        }
        for (let d = 1; d <= 253; d++) {
            addOctet(currentLast + d);
            addOctet(currentLast - d);
        }
        
        const BATCH = 24;
        let idx = 0;
        
        function probe(ipNum, done) {
            const targetIp = subnetPrefix + ipNum;
            const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
            const timer = setTimeout(() => { if (controller) controller.abort(); }, 2000);
            const opts = { mode: 'cors' };
            if (controller) opts.signal = controller.signal;
            fetch(`http://${targetIp}:8088/api/status`, opts)
                .then(r => r.json())
                .then(res => {
                    if (res && (res.connected !== undefined || res.power !== undefined) && !found) {
                        found = true;
                        isAutoScanning = false;
                        failedPolls = 0;
                        if (currentHost !== targetIp && currentHost !== 'localhost' && currentHost !== '127.0.0.1') {
                            window.location.replace(`http://${targetIp}:8088${window.location.pathname}`);
                        }
                    }
                })
                .catch(() => {})
                .then(() => {
                    clearTimeout(timer);
                    if (done) done();
                });
        }
        
        function runBatch() {
            if (found || idx >= ordered.length) {
                isAutoScanning = false;
                return;
            }
            const slice = ordered.slice(idx, idx + BATCH);
            idx += BATCH;
            let pending = slice.length;
            slice.forEach(n => {
                probe(n, () => {
                    pending--;
                    if (pending <= 0 && !found) runBatch();
                });
            });
        }
        runBatch();
        
        setTimeout(() => { isAutoScanning = false; }, 45000);
    }

    
    
    // ================= GITHUB PAGES DEMO MODE FALLBACK =================
    const isGhPages = window.location.hostname.includes('github.io') || window.location.protocol === 'file:' || window.location.search.includes('demo=1');
    let demoTimer = 0;
    let demoPower = 132.4;
    let demoVoltage = 219.8;
    let demoIsRunning = true;
    let demoCycleSec = 840;

    const sampleCycles = [
        { "full_end": "2026-09-01T14:25:00", "date": "01.09.2026", "date_short": "01.09", "start": "13:59", "end": "14:25", "duration_sec": 1560, "duration_str": "26 мин", "rest_sec": 3000, "rest_str": "50 мин", "rest_start": "14:25", "rest_end": "15:15", "krv": "0.34", "avg_power": 131.2, "avg_voltage": 208.5, "cycle_type": "cooling" },
        { "full_end": "2026-09-01T13:13:00", "date": "01.09.2026", "date_short": "01.09", "start": "12:33", "end": "13:13", "duration_sec": 2400, "duration_str": "40 мин", "rest_sec": 2760, "rest_str": "46 мин", "rest_start": "13:13", "rest_end": "13:59", "krv": "0.47", "avg_power": 133.0, "avg_voltage": 209.1, "cycle_type": "cooling" },
        { "full_end": "2026-09-01T11:39:00", "date": "01.09.2026", "date_short": "01.09", "start": "11:19", "end": "11:39", "duration_sec": 1200, "duration_str": "20 мин", "rest_sec": 3300, "rest_str": "55 мин", "rest_start": "11:39", "rest_end": "12:33", "krv": "0.27", "avg_power": 129.8, "avg_voltage": 211.4, "cycle_type": "cooling" },
        { "full_end": "2026-09-01T10:25:00", "date": "01.09.2026", "date_short": "01.09", "start": "10:04", "end": "10:25", "duration_sec": 1260, "duration_str": "21 мин", "rest_sec": 3240, "rest_str": "54 мин", "rest_start": "10:25", "rest_end": "11:19", "krv": "0.28", "avg_power": 130.5, "avg_voltage": 210.8, "cycle_type": "cooling" },
        { "full_end": "2026-09-01T08:05:00", "date": "01.09.2026", "date_short": "01.09", "start": "07:45", "end": "08:05", "duration_sec": 1200, "duration_str": "20 мин", "rest_sec": 1080, "rest_str": "18 мин", "rest_start": "08:05", "rest_end": "08:23", "krv": "0.53", "avg_power": 164.5, "avg_voltage": 212.0, "cycle_type": "defrost" },
        { "full_end": "2026-09-01T06:50:00", "date": "01.09.2026", "date_short": "01.09", "start": "06:22", "end": "06:50", "duration_sec": 1680, "duration_str": "28 мин", "rest_sec": 3300, "rest_str": "55 мин", "rest_start": "06:50", "rest_end": "07:45", "krv": "0.34", "avg_power": 132.1, "avg_voltage": 214.2, "cycle_type": "cooling" }
    ];

    const mockHistoryData = {
        cycles: sampleCycles,
        blackouts: [
            {
                start: "29.08.2026 13:00",
                end: "29.08.2026 15:03",
                duration_str: "2 ч 3 мин",
                status: "normal",
                food_safety: "🟢 Оценка без датчика: за ≤4 ч камера обычно теряет около 1°C"
            }
        ],
        summary: {
            overall_krv: "0.34",
            krv_status: "Оптимальный",
            total_cycles: 6
        }
    };

    if (isGhPages) {
        fullArchiveCyclesData = sampleCycles;
        allBlackoutsData = mockHistoryData.blackouts;
        function showLandingLinks() {
            const deskLanding = document.getElementById('desktop-landing-btn');
            if (deskLanding) deskLanding.style.display = 'inline-flex';
            const drawerLanding = document.getElementById('drawer-landing-btn');
            if (drawerLanding) drawerLanding.style.display = 'flex';
        }
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', showLandingLinks);
        } else {
            showLandingLinks();
        }
    }

    function getMockStatus() {
        demoTimer++;
        if (demoIsRunning) {
            demoPower = 129 + Math.sin(demoTimer / 5) * 4 + (Math.random() * 2);
            demoCycleSec += 3;
            if (demoCycleSec > 1600) {
                demoIsRunning = false;
                demoCycleSec = 0;
            }
        } else {
            demoPower = 0.0;
            demoCycleSec += 3;
            if (demoCycleSec > 2800) {
                demoIsRunning = true;
                demoCycleSec = 0;
            }
        }
        demoVoltage = 219 + Math.sin(demoTimer / 8) * 3;

        return {
            "connected": true,
            "connection_source": "local_wifi",
            "power": demoPower,
            "voltage": demoVoltage,
            "current": demoPower > 10 ? (demoPower / demoVoltage) : 0.0,
            "is_running": demoIsRunning,
            "current_mode": demoIsRunning ? "cooling" : "idle",
            "cycle_duration_sec": demoIsRunning ? demoCycleSec : 0,
            "rest_duration_sec": !demoIsRunning ? demoCycleSec : 0,
            "last_update": new Date().toTimeString().split(' ')[0],
            "temp_freezer": demoIsRunning ? -18.8 : -17.4,
            "temp_fridge": 4.1,
            "temp_freezer_estimated": true,
            "temp_fridge_estimated": true,
            "cloud_quota": {
                "remaining": 49994,
                "total_limit": 50000,
                "used_today": 6,
                "forecast_text": "100% экономия: 0 запросов/день при LAN"
            },
            "last_blackout": {
                "detected": true,
                "date": "29.08.2026",
                "start": "13:00",
                "end": "15:03",
                "duration_str": "2 ч 3 мин",
                "food_safety": "🟢 Оценка без датчика: за ≤4 ч камера обычно теряет около 1°C"
            }
        };
    }

    let statusAbortCtrl = null;

    function pollStatus() {
        if (isGhPages) {
            handleStatusPayload(getMockStatus());
            return;
        }
        if (statusAbortCtrl) {
            try { statusAbortCtrl.abort(); } catch (e) {}
        }
        statusAbortCtrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        let timedOut = false;
        const timer = setTimeout(function() {
            timedOut = true;
            if (statusAbortCtrl) {
                try { statusAbortCtrl.abort(); } catch (e) {}
            }
        }, 2500);

        const opts = statusAbortCtrl ? { signal: statusAbortCtrl.signal } : {};
        fetch('/api/status', opts)
            .then(function(r) {
                if (!r.ok) throw new Error('HTTP ' + r.status);
                return r.json();
            })
            .then(function(data) {
                clearTimeout(timer);
                handleStatusPayload(data);
            })
            .catch(function(err) {
                clearTimeout(timer);
                if (!timedOut && err && (err.name === 'AbortError' || err.message === 'The user aborted a request.')) {
                    return; // superseded by newer poll
                }
                console.error('pollStatus error:', err);
                failedPolls++;
                if (failedPolls >= 3) {
                    showServerOfflineState();
                }
                if (failedPolls >= 5) { // require 5 consecutive failures (~15s)
                    autoDiscoverNewIP();
                }
            });
    }

    function handleStatusPayload(data) {
        failedPolls = 0;
        isAutoScanning = false;
        serverOffline = false;
        
        if (typeof onInitialDataLoaded === 'function') {
            onInitialDataLoaded();
        }

        if (data.app_version) {
            document.querySelectorAll('.about-pro-badge, .badge-pro').forEach(function(el) {
                el.textContent = data.app_version;
            });
        }
        
        const cloudDot = document.getElementById('cloud-dot');
        const cloudText = document.getElementById('cloud-text');
        if (data.connected) {
            cloudDot.className = 'dot dot-green';
            if (data.connection_source === 'local_wifi') {
                cloudText.innerText = 'Розетка по локальной сети (без облака)';
            } else {
                cloudText.innerText = 'Tuya Cloud API: запасной канал';
            }
            document.getElementById('last-sync').innerText = 'Обновлено: ' + (data.last_update || '--');
        } else {
            cloudDot.className = 'dot dot-red';
            cloudText.innerText = data.error_message || 'Ожидание настройки API Tuya Cloud';
        }

        // Update Channel & Quota Card
        const qCard = document.getElementById('channel-quota-card');
        const qIcon = document.getElementById('channel-icon');
        const qTitle = document.getElementById('channel-title');
        const qSub = document.getElementById('channel-subtitle');
        const qBadge = document.getElementById('quota-badge');
        const cBadge = document.getElementById('channel-badge');

        const quota = data.cloud_quota || {};
        const rem = quota.remaining !== undefined ? quota.remaining : 50000;
        const tot = quota.total_limit || 50000;
        const todayUsed = quota.used_today || 0;
        const isLan = (data.connection_source === 'local_wifi');

        if (qCard && qTitle && qSub) {
            if (isLan) {
                qCard.style.borderLeftColor = '#10b981';
                if (qIcon) {
                    qIcon.className = 'banner-icon-badge banner-icon-green';
                    qIcon.innerHTML = UI_ICONS.lanCard;
                }
                qTitle.innerHTML = 'Канал связи: <strong>Прямой локальный Wi-Fi</strong> (без облака)';
                qSub.innerHTML = `${UI_ICONS.shield} Прямой локальный опрос розетки по Wi-Fi (протокол v3.5) | Полная независимость от интернета и серверов Tuya`;
                if (qBadge) {
                    qBadge.innerText = 'Автономный LAN: 100%';
                    qBadge.style.color = '#10b981';
                    qBadge.style.background = 'rgba(16,185,129,0.15)';
                }
                if (cBadge) {
                    cBadge.innerText = 'Опрос розетки: 4 сек';
                    cBadge.style.color = '#38bdf8';
                    cBadge.style.background = 'rgba(56,189,248,0.15)';
                }
            } else {
                qCard.style.borderLeftColor = '#f59e0b';
                if (qIcon) {
                    qIcon.className = 'banner-icon-badge banner-icon-amber';
                    qIcon.innerHTML = UI_ICONS.cloudCard;
                }
                qTitle.innerHTML = 'Канал связи: <strong>Tuya Cloud API (Эко-резерв)</strong>';
                qSub.innerHTML = `${UI_ICONS.warn} Запросов сегодня: <strong>${todayUsed}</strong> | ${escapeHTML(quota.forecast_text || 'Эко-режим: ~1400/день')}`;
                if (qBadge) {
                    qBadge.innerText = `Остаток квоты: ${rem} / ${tot}`;
                    qBadge.style.color = '#f59e0b';
                    qBadge.style.background = 'rgba(245,158,11,0.15)';
                }
                if (cBadge) {
                    cBadge.innerText = 'Облако: Эко 25/60с';
                    cBadge.style.color = '#f59e0b';
                    cBadge.style.background = 'rgba(245,158,11,0.15)';
                }
            }
        }

        const dSrv = document.getElementById('drawer-server-ip');
        const dChan = document.getElementById('drawer-channel-info');
        const dQuota = document.getElementById('drawer-quota-info');
        if (dSrv) {
            dSrv.innerText = (window.location.hostname || 'localhost') + (window.location.port ? ':' + window.location.port : '');
        }
        if (dChan) {
            dChan.innerHTML = isLan ? 'Канал: <strong style="color:#10b981;">Прямой LAN Wi-Fi (v3.5)</strong>' : 'Канал: <strong style="color:#f59e0b;">Tuya Cloud API</strong>';
        }
        if (dQuota) {
            dQuota.innerHTML = isLan
                ? 'Режим: <strong style="color:#10b981;">100% Автономный (без облака)</strong>'
                : `Квота: <strong style="color:#f59e0b;">${rem} / ${tot}</strong>`;
        }

        const isBlackout = (data.current_mode === 'blackout' || data.blackout_active);

        if (isBlackout) {
            document.getElementById('live-power').innerHTML = `0.0 <span class="unit">Вт</span>`;
            document.getElementById('live-voltage').innerHTML = `<span style="color:#ef4444;font-weight:bold;">0.0</span> <span class="unit" style="color:#ef4444;">В (НЕТ СЕТИ)</span>`;
            document.getElementById('live-current').innerHTML = `0.00 <span class="unit">А</span>`;
        } else {
            document.getElementById('live-power').innerHTML = `${data.power.toFixed(1)} <span class="unit">Вт</span>`;
            document.getElementById('live-voltage').innerHTML = `${data.voltage.toFixed(1)} <span class="unit">В</span>`;
            document.getElementById('live-current').innerHTML = `${data.current.toFixed(2)} <span class="unit">А</span>`;
        }
        
        const freezerEst = (data.temp_freezer_estimated !== undefined)
            ? data.temp_freezer_estimated
            : ((data.temp_is_estimated !== undefined) ? data.temp_is_estimated : (!data.temp_sensor_connected));
        const fridgeEst = (data.temp_fridge_estimated !== undefined) ? data.temp_fridge_estimated : true;
        const fTag = document.getElementById('freezer-tag');
        const rTag = document.getElementById('fridge-tag');
        const fDesc = document.getElementById('freezer-desc');
        const rDesc = document.getElementById('fridge-desc');
        
        if (fTag) {
            if (freezerEst) {
                fTag.innerHTML = UI_ICONS.chartTag + ' МОДЕЛЬ (ОЦЕНКА)';
                fTag.style.color = '#38bdf8';
                fTag.style.background = 'rgba(56,189,248,0.15)';
                if (fDesc) fDesc.innerText = 'Теплофизическая модель (физический датчик не подключен)';
            } else {
                fTag.innerHTML = UI_ICONS.sensorTag + ' ТЕЛЕМЕТРИЯ ДАТЧИКА';
                fTag.style.color = '#10b981';
                fTag.style.background = 'rgba(16,185,129,0.15)';
                if (fDesc) fDesc.innerText = 'Прямые показания с физического термодатчика Tuya';
            }
        }
        if (rTag) {
            if (fridgeEst) {
                rTag.innerHTML = UI_ICONS.chartTag + ' МОДЕЛЬ (ОЦЕНКА)';
                rTag.style.color = '#10b981';
                rTag.style.background = 'rgba(16,185,129,0.15)';
                if (rDesc) rDesc.innerText = 'Теплофизическая модель (отдельный датчик камеры не подключен)';
            } else {
                rTag.innerHTML = UI_ICONS.sensorTag + ' ТЕЛЕМЕТРИЯ ДАТЧИКА';
                rTag.style.color = '#10b981';
                rTag.style.background = 'rgba(16,185,129,0.15)';
                if (rDesc) rDesc.innerText = 'Прямые показания с физического термодатчика Tuya';
            }
        }
        
        function formatTempHtml(val, estimated) {
            if (val === undefined || val === null || val === '') return '—';
            const n = Number(val);
            if (!isFinite(n)) return '—';
            const sign = n > 0 ? '+' : '';
            const prefix = estimated ? '≈ ' : '';
            return `${prefix}${sign}${n.toFixed(1)} <span class="unit">°C</span>`;
        }
        if (data.temp_freezer !== undefined) {
            const fVal = document.getElementById('temp-freezer-val');
            if (fVal) fVal.innerHTML = formatTempHtml(data.temp_freezer, freezerEst);
        }
        if (data.temp_fridge !== undefined) {
            const rVal = document.getElementById('temp-fridge-val');
            if (rVal) rVal.innerHTML = formatTempHtml(data.temp_fridge, fridgeEst);
        }

        // Update Blackout Status Banner
        const bCard = document.getElementById('blackout-card');
        const bIcon = document.getElementById('blackout-icon');
        const bTitle = document.getElementById('blackout-title');
        const bSub = document.getElementById('blackout-subtitle');
        const bBadge = document.getElementById('blackout-badge');
        if (isBlackout) {
            if (bCard) bCard.style.borderLeftColor = '#ef4444';
            if (bIcon) bIcon.className = 'banner-icon-badge banner-icon-red';
            if (bTitle && bSub && bBadge) {
                const bDur = data.blackout_duration_str || (Math.floor((data.blackout_duration_sec || 0) / 60) + ' мин');
                bTitle.innerHTML = `<span style="color:#ef4444;">${UI_ICONS.bolt}</span> <strong>АВАРИЯ ЭЛЕКТРОСЕТИ: ЭЛЕКТРИЧЕСТВО ОТКЛЮЧЕНО ПРЯМО СЕЙЧАС!</strong>`;
                bSub.innerHTML = `Длительность: <strong>${escapeHTML(bDur)}</strong>. Розетка обесточена. Холодильник изолирован, продукты удерживают холод.`;
                bBadge.innerHTML = '<span class="led-dot led-red"></span> БЛЭКАУТ: ' + escapeHTML(bDur);
                bBadge.style.color = '#ef4444';
                bBadge.style.background = 'rgba(239,68,68,0.2)';
            }
        } else if (data.last_blackout && data.last_blackout.detected) {
            if (bCard) bCard.style.borderLeftColor = '#f59e0b';
            if (bIcon) bIcon.className = 'banner-icon-badge banner-icon-amber';
            if (bTitle && bSub && bBadge) {
                bTitle.innerHTML = `<span style="color:#f59e0b;">${UI_ICONS.bolt}</span> Отключение света: <strong>${escapeHTML(data.last_blackout.date)} (${escapeHTML(data.last_blackout.start)} → ${escapeHTML(data.last_blackout.end)})</strong>`;
                bSub.innerHTML = `Длительность: <strong>${escapeHTML(data.last_blackout.duration_str)}</strong>. ${formatSafetyHTML(data.last_blackout.food_safety)}`;
                bBadge.innerText = data.last_blackout.duration_str;
                bBadge.style.color = '#f59e0b';
                bBadge.style.background = 'rgba(245,158,11,0.15)';
            }
        }

        const desc = document.getElementById('live-state-desc');
        const cycleBox = document.getElementById('cycle-box-card');
        const timerTitle = document.getElementById('timer-title');
        const timerVal = document.getElementById('auto-timer');
        const verdictEl = document.getElementById('cycle-verdict');
        const progLabel = document.getElementById('cycle-progress-label');
        const progPct = document.getElementById('cycle-progress-pct');
        const progFill = document.getElementById('cycle-progress-fill');
        
        lastStatus = data;
        syncLiveTimer(data);
        if (isBlackout) {
            desc.innerHTML = '<span class="led-dot led-red"></span> ЭЛЕКТРИЧЕСТВО ОТКЛЮЧЕНО (БЛЭКАУТ)';
            desc.style.color = '#ef4444';
            
            timerTitle.innerHTML = UI_ICONS.bolt + ' АКТИВНЫЙ РЕЖИМ: АВАРИЯ ЭЛЕКТРОСЕТИ (БЛЭКАУТ)';
            timerTitle.style.color = '#ef4444';
            timerVal.style.color = '#ef4444';
            timerVal.style.background = 'rgba(239, 68, 68, 0.14)';
            timerVal.style.borderColor = 'rgba(239, 68, 68, 0.45)';
            timerVal.style.textShadow = '0 0 12px rgba(239, 68, 68, 0.35)';
            if (cycleBox) cycleBox.style.borderColor = 'rgba(239, 68, 68, 0.35)';

            const bSec = Number(data.blackout_duration_sec) || 0;
            const bMin = Math.floor(bSec / 60);
            const pct = Math.min(100, Math.round((bSec / (240 * 60)) * 100));
            verdictEl.innerHTML = `${UI_ICONS.warn} Питание розетки отсутствует! Сеть обесточена (авария длится <strong>${bMin} мин</strong>). Холодильник изолирован и удерживает накопленный холод.`;
            if (progLabel) progLabel.innerText = `Автономное удержание холода: ${bMin} мин (безопасный запас до 240 мин)`;
            if (progPct) { progPct.innerText = `${pct}%`; progPct.style.color = '#ef4444'; }
            if (progFill) {
                progFill.style.width = `${pct}%`;
                progFill.style.background = 'linear-gradient(90deg, #ef4444, #f87171)';
                progFill.style.boxShadow = '0 0 10px rgba(239,68,68,0.5)';
            }
        } else if (data.current_mode === 'defrost') {
            desc.innerHTML = '<span class="led-dot led-orange"></span> Автооттайка No Frost (ТЭН)';
            desc.style.color = '#f97316';
            
            timerTitle.innerHTML = UI_ICONS.flame + ' АКТИВНЫЙ РЕЖИМ: АВТООТТАЙКА NO FROST (ТЭН)';
            timerTitle.style.color = '#f97316';
            timerVal.style.color = '#f97316';
            timerVal.style.background = 'rgba(249, 115, 22, 0.14)';
            timerVal.style.borderColor = 'rgba(249, 115, 22, 0.45)';
            timerVal.style.textShadow = '0 0 12px rgba(249, 115, 22, 0.35)';
            if (cycleBox) cycleBox.style.borderColor = 'rgba(249, 115, 22, 0.35)';

            const cSec = Number(data.cycle_duration_sec) || 0;
            const cMin = Math.floor(cSec / 60);
            const pct = Math.min(100, Math.round((cSec / (25 * 60)) * 100));
            verdictEl.innerHTML = UI_ICONS.flame + ' Компрессор отключен. Электронагреватель (ТЭН ~165 Вт) растапливает иней на испарителе. Норма: <strong>10–25 минут</strong>.';
            if (progLabel) progLabel.innerText = `Фаза автооттайки испарителя: ${cMin} мин из ~25 мин (норма ТЭНа 10–25 мин)`;
            if (progPct) { progPct.innerText = `${pct}%`; progPct.style.color = '#f97316'; }
            if (progFill) {
                progFill.style.width = `${pct}%`;
                progFill.style.background = 'linear-gradient(90deg, #f97316, #fb923c)';
                progFill.style.boxShadow = '0 0 10px rgba(249,115,22,0.5)';
            }
        } else if (data.is_running) {
            desc.innerHTML = '<span class="led-dot led-green"></span> Компрессор работает (Охлаждение)';
            desc.style.color = '#10b981';
            
            timerTitle.innerHTML = '<span class="led-dot led-green"></span> АКТИВНЫЙ РЕЖИМ: ОХЛАЖДЕНИЕ (КОМПРЕССОР)';
            timerTitle.style.color = '#10b981';
            timerVal.style.color = '#10b981';
            timerVal.style.background = 'rgba(16, 185, 129, 0.14)';
            timerVal.style.borderColor = 'rgba(16, 185, 129, 0.45)';
            timerVal.style.textShadow = '0 0 12px rgba(16, 185, 129, 0.35)';
            if (cycleBox) cycleBox.style.borderColor = 'rgba(16, 185, 129, 0.32)';

            const cSec = Number(data.cycle_duration_sec) || 0;
            const cMin = Math.floor(cSec / 60);
            const targetSec = cMin <= 45 ? (45 * 60) : (240 * 60);
            const pct = Math.min(100, Math.round((cSec / targetSec) * 100));
            verdictEl.innerHTML = UI_ICONS.snowflake + ' Компрессор активно морозит продукты. Штатный цикл <strong>15–45 мин</strong>; при загрузке норма до <strong>3.5–5 ч</strong>.';
            if (progLabel) {
                progLabel.innerText = cMin <= 45
                    ? `Прогресс цикла заморозки: ${cMin} мин из ~45 мин (штатная норма 15–45 мин)`
                    : `Интенсивный набор холода: ${cMin} мин (при загрузке продуктов норма до 210–300 мин)`;
            }
            if (progPct) { progPct.innerText = `${pct}%`; progPct.style.color = '#10b981'; }
            if (progFill) {
                progFill.style.width = `${pct}%`;
                progFill.style.background = 'linear-gradient(90deg, #10b981, #34d399)';
                progFill.style.boxShadow = '0 0 10px rgba(16,185,129,0.5)';
            }
        } else {
            desc.innerHTML = '<span class="led-dot led-slate"></span> Компрессор выключен (Отдых)';
            desc.style.color = '#94a3b8';
            
            const restSec = Number(data.rest_duration_sec) || 0;
            const restMin = Math.floor(restSec / 60);
            const estRemain = Math.max(0, 45 - restMin);
            const lockout = data.protection_lockout_sec || 0;
            const pct = Math.min(100, Math.round((restSec / (45 * 60)) * 100));
            
            timerTitle.innerHTML = '<span class="led-dot led-cyan"></span> АКТИВНЫЙ РЕЖИМ: ОТДЫХ КОМПРЕССОРА (СТОЯНКА)';
            timerTitle.style.color = '#06b6d4';
            timerVal.style.color = '#06b6d4';
            timerVal.style.background = 'rgba(6, 182, 212, 0.12)';
            timerVal.style.borderColor = 'rgba(6, 182, 212, 0.35)';
            timerVal.style.textShadow = '0 0 10px rgba(6, 182, 212, 0.3)';
            if (cycleBox) cycleBox.style.borderColor = 'rgba(6, 182, 212, 0.3)';

            let restHtml = `${UI_ICONS.snowflake} Корпус удерживает мороз. Отдых длится <strong>${restMin} мин</strong> (норма: 35–55 мин). Ожидаемый запуск через ~<strong>${estRemain} мин</strong>.`;
            if (data.protection_active && lockout > 0) {
                restHtml += ` Пауза пуска: <strong>${lockout} с</strong>.`;
            }
            verdictEl.innerHTML = restHtml;
            if (progLabel) progLabel.innerText = `Прогресс отдыха: ${restMin} мин из ~45 мин (штатная норма 35–55 мин)`;
            if (progPct) { progPct.innerText = `${pct}%`; progPct.style.color = '#06b6d4'; }
            if (progFill) {
                progFill.style.width = `${pct}%`;
                progFill.style.background = 'linear-gradient(90deg, #06b6d4, #38bdf8)';
                progFill.style.boxShadow = '0 0 10px rgba(6,182,212,0.5)';
            }
        }

        // Health & Anomaly Diagnostics Banner Update
        const healthCard = document.getElementById('health-card');
        const healthIcon = document.getElementById('health-icon');
        const healthTitle = document.getElementById('health-title');
        const healthSubtitle = document.getElementById('health-subtitle');
        const healthBadge = document.getElementById('health-badge');

        if (data.current_mode === 'defrost') {
            const durMin = Math.floor(data.cycle_duration_sec / 60);
            healthCard.style.borderLeftColor = '#f97316';
            healthIcon.className = 'banner-icon-badge banner-icon-orange';
            healthIcon.innerHTML = UI_ICONS.healthDefrost;
            healthTitle.innerHTML = '<span class="led-dot led-orange"></span> Автооттайка испарителя No Frost (ТЭН)';
            healthSubtitle.innerText = `Компрессор спит. Нагреватель растапливает иней уже ${durMin} мин (норма: 10–25 мин). Талая вода уходит в дренаж.`;
            healthBadge.innerText = 'Оттайка: ТЭН 165W';
            healthBadge.style.color = '#f97316';
            healthBadge.style.background = 'rgba(249, 115, 22, 0.15)';
        } else if (data.is_running) {
            const durMin = Math.floor(data.cycle_duration_sec / 60);
            if (durMin <= 45) {
                healthCard.style.borderLeftColor = '#10b981';
                healthIcon.className = 'banner-icon-badge banner-icon-green';
                healthIcon.innerHTML = UI_ICONS.healthOk;
                healthTitle.innerHTML = '<span class="led-dot led-green"></span> Штатная работа компрессора (15–45 мин)';
                healthSubtitle.innerText = `Компрессор работает ${durMin} мин. Система No Frost циркулирует холод штатно.`;
                healthBadge.innerText = 'Режим: Штатный';
                healthBadge.style.color = '#10b981';
                healthBadge.style.background = 'rgba(16, 185, 129, 0.15)';
            } else if (durMin <= 150) {
                healthCard.style.borderLeftColor = '#f59e0b';
                healthIcon.className = 'banner-icon-badge banner-icon-amber';
                healthIcon.innerHTML = UI_ICONS.healthLoad;
                healthTitle.innerHTML = '<span class="led-dot led-amber"></span> Повышенная нагрузка (донабор холода)';
                healthSubtitle.innerText = `Компрессор работает ${durMin} мин. Норма при открывании дверей или малой загрузке (1.5–2.5 ч).`;
                healthBadge.innerText = 'Донабор холода / Загрузка';
                healthBadge.style.color = '#f59e0b';
                healthBadge.style.background = 'rgba(245, 158, 11, 0.15)';
            } else if (durMin <= 420) {
                healthCard.style.borderLeftColor = '#f97316';
                healthIcon.className = 'banner-icon-badge banner-icon-orange';
                healthIcon.innerHTML = UI_ICONS.healthDeep;
                healthTitle.innerHTML = '<span class="led-dot led-orange"></span> Глубокая проморозка (загрузка / после блэкаута)';
                healthSubtitle.innerText = `Компрессор работает ${durMin} мин. Штатно после отключения света или большой загрузки теплых продуктов (норма 3.5–5 ч, запас до 7 ч).`;
                healthBadge.innerText = 'Загрузка / после блэкаута';
                healthBadge.style.color = '#f97316';
                healthBadge.style.background = 'rgba(249, 115, 22, 0.15)';
            } else {
                healthCard.style.borderLeftColor = '#ef4444';
                healthIcon.className = 'banner-icon-badge banner-icon-red';
                healthIcon.innerHTML = UI_ICONS.healthAlert;
                healthTitle.innerHTML = '<span class="led-dot led-red"></span> Внимание: Непрерывная работа компрессора (> 7 ч)';
                healthSubtitle.innerText = `Компрессор работает уже ${durMin} мин без остановки. Проверьте дверь, уплотнители, термостат и уровень фреона.`;
                healthBadge.innerText = 'Тревога: Работа > 7ч';
                healthBadge.style.color = '#ef4444';
                healthBadge.style.background = 'rgba(239, 68, 68, 0.15)';
            }
        } else {
            const restSec = data.rest_duration_sec || 0;
            const restMin = Math.floor(restSec / 60);
            if (restMin <= 60) {
                healthCard.style.borderLeftColor = '#06b6d4';
                healthIcon.className = 'banner-icon-badge banner-icon-cyan';
                healthIcon.innerHTML = UI_ICONS.healthRest;
                healthTitle.innerHTML = '<span class="led-dot led-cyan"></span> Штатный отдых (Удержание холода)';
                healthSubtitle.innerText = `Компрессор отдыхает ${restMin} мин (норма: 35–55 мин). Термоизоляция и уплотнители отлично держат мороз.`;
                healthBadge.innerText = 'Отдых: Норма';
                healthBadge.style.color = '#06b6d4';
                healthBadge.style.background = 'rgba(6, 182, 212, 0.15)';
            } else if (restMin <= 95) {
                healthCard.style.borderLeftColor = '#3b82f6';
                healthIcon.className = 'banner-icon-badge banner-icon-blue';
                healthIcon.innerHTML = UI_ICONS.healthDeepRest;
                healthTitle.innerHTML = '<span class="led-dot led-blue"></span> Глубокий покой (> 1 ч отдыха)';
                healthSubtitle.innerText = `Холодильник отдыхает уже ${restMin} мин. Камера глубоко проморожена, дверь не открывали.`;
                healthBadge.innerText = 'Глубокий мороз';
                healthBadge.style.color = '#3b82f6';
                healthBadge.style.background = 'rgba(59, 130, 246, 0.15)';
            } else {
                healthCard.style.borderLeftColor = '#f59e0b';
                healthIcon.className = 'banner-icon-badge banner-icon-amber';
                healthIcon.innerHTML = UI_ICONS.healthLoad;
                healthTitle.innerHTML = '<span class="led-dot led-amber"></span> Внимание: Длительный простой (> 1.5 ч)';
                healthSubtitle.innerText = `Холодильник не включается уже ${restMin} мин. Если в морозилке тепло, проверьте терморегулятор или таймер оттайки.`;
                healthBadge.innerText = 'Длительный простой';
                healthBadge.style.color = '#f59e0b';
                healthBadge.style.background = 'rgba(245, 158, 11, 0.15)';
            }
        }
        
        // Add to chart
        if (data.last_update) {
            liveChart.data.labels.push(data.last_update);
            liveChart.data.datasets[0].data.push(data.power);
            liveChart.data.datasets[1].data.push(data.voltage);
            liveChart.data.datasets[2].label = freezerEst ? 'Морозилка °C (модель)' : 'Морозилка °C';
            liveChart.data.datasets[2].data.push(data.temp_freezer != null ? data.temp_freezer : null);
            if (liveChart.data.labels.length > 25) {
                liveChart.data.labels.shift();
                liveChart.data.datasets[0].data.shift();
                liveChart.data.datasets[1].data.shift();
                liveChart.data.datasets[2].data.shift();
            }
            liveChart.update();
        }

        if (prevRunningState !== null && prevRunningState !== data.is_running) {
            updateCyclesTable();
            historyTick = 0;
            if (prevRunningState === true && data.is_running === false) {
                playGentleChime();
            }
        }
        prevRunningState = data.is_running;

        historyTick++;
        if (historyTick === 1 || historyTick % 3 === 0) {
            updateCyclesTable();
        }
    }


    function escapeHTML(str) {
        if (!str) return '';
        return String(str).replace(/[&<>'"]/g, function(tag) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag;
        });
    }

    function formatSafetyHTML(raw) {
        if (!raw) return '';
        let s = String(raw).trim();
        let prefix = '';
        if (s.indexOf('🟢') === 0) {
            prefix = '<span class="led-dot led-green"></span> ';
            s = s.replace(/^🟢\s*/, '');
        } else if (s.indexOf('🟡') === 0) {
            prefix = '<span class="led-dot led-amber"></span> ';
            s = s.replace(/^🟡\s*/, '');
        } else if (s.indexOf('🟠') === 0) {
            prefix = '<span class="led-dot led-orange"></span> ';
            s = s.replace(/^🟠\s*/, '');
        } else if (s.indexOf('🔴') === 0) {
            prefix = '<span class="led-dot led-red"></span> ';
            s = s.replace(/^🔴\s*/, '');
        } else if (s.indexOf('⚪') === 0) {
            prefix = '<span class="led-dot led-slate"></span> ';
            s = s.replace(/^⚪\s*/, '');
        }
        return prefix + escapeHTML(s);
    }

    function loadFullArchive(callback) {
        if (fullArchiveCyclesData) {
            if (callback) callback();
            return;
        }
        if (isArchiveLoading) return;
        isArchiveLoading = true;

        const tbody = document.getElementById('archive-body');
        if (tbody && document.getElementById('archive-modal').style.display === 'flex') {
            tbody.innerHTML = '<tr><td colspan="10" style="text-align:center; padding:30px; color:#38bdf8;">' + UI_ICONS.spinner + ' Загрузка полного архива измерений...</td></tr>';
        }

        fetch('/api/history?limit=all')
            .then(r => r.json())
            .then(data => {
                isArchiveLoading = false;
                fullArchiveCyclesData = data.cycles || [];
                allBlackoutsData = data.blackouts || [];
                if (callback) {
                    callback();
                } else if (document.getElementById('archive-modal').style.display === 'flex') {
                    renderArchiveTable(currentArchiveFilter);
                }
            })
            .catch(err => {
                console.error("Ошибка загрузки архива:", err);
                isArchiveLoading = false;
                if (callback) callback();
            });
    }

    function openArchiveModal() {
        document.getElementById('archive-modal').style.display = 'flex';
        if (!fullArchiveCyclesData && !isGhPages) {
            renderArchiveTable(currentArchiveFilter);
            loadFullArchive();
        } else {
            renderArchiveTable(currentArchiveFilter);
        }
    }

    function closeArchiveModal() {
        document.getElementById('archive-modal').style.display = 'none';
    }

    function filterArchive(type) {
        currentArchiveFilter = type;
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        const activeBtn = document.getElementById('filter-' + type);
        if (activeBtn) activeBtn.classList.add('active');
        renderArchiveTable(type);
    }

    function createCycleRow(c) {
        const mins = Math.floor((c.duration_sec || 0) / 60);
        const rawDur = c.duration_str || formatHm(c.duration_sec);
        let durHtml = escapeHTML(rawDur);
        let verdictHtml = '<span class="led-dot led-green"></span> Заморозка (Компрессор)';
        let color = '#10b981';
        let bgStyle = '';
        let restHtml = escapeHTML(c.rest_str || '—');
        let restFrom = c.rest_start || '—';
        let restTo = c.rest_end || '—';
        let krvDisplay = (c.krv !== undefined && c.krv !== null && c.krv !== '') ? `${c.krv}` : '—';
        let pwrDisplay = `${c.avg_power} Вт`;
        
        if (c.live) {
            if (c.cycle_type === 'idle') {
                verdictHtml = '<span class="led-dot led-cyan"></span> Отдых (сейчас)';
                color = '#06b6d4';
            } else if (c.cycle_type === 'defrost') {
                verdictHtml = UI_ICONS.flame + ' Оттайка (сейчас)';
                color = '#f97316';
            } else {
                verdictHtml = '<span class="led-dot led-green"></span> Заморозка (сейчас)';
                color = '#10b981';
            }
            bgStyle = 'background: rgba(56,189,248,0.10);';
        } else if (c.cycle_type === 'blackout') {
            durHtml = UI_ICONS.bolt + ' ' + escapeHTML(rawDur);
            verdictHtml = UI_ICONS.bolt + ' Отключение света (' + escapeHTML(rawDur) + ')';
            color = '#f59e0b';
            restHtml = UI_ICONS.bolt + ' Сбой 220V';
            restFrom = '—';
            restTo = '—';
            krvDisplay = '—';
            pwrDisplay = '0 Вт (Сеть)';
            bgStyle = 'background: rgba(245,158,11,0.08);';
        } else if (c.cycle_type === 'defrost') {
            verdictHtml = UI_ICONS.flame + ' Автооттайка No Frost (ТЭН)';
            color = '#f97316';
            bgStyle = 'background: rgba(249,115,22,0.06);';
        } else if (mins > 360) {
            verdictHtml = '<span class="led-dot led-red"></span> Длительная работа (> 6ч)';
            color = '#ef4444';
        } else if (mins < 5) {
            verdictHtml = '<span class="led-dot led-amber"></span> Короткий запуск (< 5 мин)';
            color = '#f59e0b';
        }
        
        const dateStr = c.date_short || c.date || '';
        const row = document.createElement('tr');
        if (bgStyle) row.setAttribute('style', bgStyle);
        row.innerHTML = `
            <td><span style="color:#94a3b8; font-weight:600;">${escapeHTML(dateStr)}</span></td>
            <td><strong>${escapeHTML(c.start)}</strong></td>
            <td><strong>${escapeHTML(c.end)}</strong></td>
            <td><span style="color:${color}; font-weight:bold;">${durHtml}</span></td>
            <td><span style="color:#06b6d4; font-weight:600;">${escapeHTML(restFrom)}</span></td>
            <td><span style="color:#06b6d4; font-weight:600;">${escapeHTML(restTo)}</span></td>
            <td><span style="color:#06b6d4; font-weight:600;">${restHtml}</span></td>
            <td><span style="font-weight:600; color:#f8fafc;">${escapeHTML(krvDisplay)}</span></td>
            <td>${escapeHTML(pwrDisplay)}</td>
            <td><span style="color:${color}; font-weight:600;">${verdictHtml}</span></td>
        `;
        return row;
    }

    function renderArchiveTable(filterType) {
        const thead = document.getElementById('archive-thead');
        const tbody = document.getElementById('archive-body');
        tbody.innerHTML = '';
        
        if (filterType === 'blackout') {
            thead.innerHTML = '<tr><th>Дата</th><th>Отключение</th><th>Включение</th><th>Длительность</th><th>Сохранность продуктов</th></tr>';
            if (allBlackoutsData.length === 0) {
                tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; color:#94a3b8; padding:30px;">' + UI_ICONS.bolt + ' Отключений электроэнергии пока не зафиксировано (Сеть стабильна).</td></tr>';
                return;
            }
            allBlackoutsData.forEach(b => {
                const row = document.createElement('tr');
                row.setAttribute('style', 'background: rgba(245,158,11,0.08);');
                row.innerHTML = `
                    <td><strong>${escapeHTML(b.date)}</strong></td>
                    <td><span style="color:#ef4444; font-weight:bold;">${escapeHTML(b.start)}</span></td>
                    <td><span style="color:#10b981; font-weight:bold;">${escapeHTML(b.end)}</span></td>
                    <td><span style="color:#f59e0b; font-weight:bold;">${escapeHTML(b.duration_str)}</span></td>
                    <td><span style="color:#cbd5e1;">${formatSafetyHTML(b.safety || b.food_safety)}</span></td>
                `;
                tbody.appendChild(row);
            });
            return;
        }

        // Standard Cycles
        thead.innerHTML = '<tr><th>Дата</th><th>Начало работы</th><th>Конец работы</th><th>Работа</th><th>Начало отдыха</th><th>Конец отдыха</th><th>Отдых</th><th>КРВ</th><th>Ср. мощность</th><th>Режим</th></tr>';
        
        const sourceList = fullArchiveCyclesData || allCyclesData;
        let filtered = sourceList;
        if (filterType === 'cooling') {
            filtered = sourceList.filter(c => c.cycle_type === 'cooling');
        } else if (filterType === 'defrost') {
            filtered = sourceList.filter(c => c.cycle_type === 'defrost');
        }

        if (filtered.length === 0) {
            if (isArchiveLoading) {
                tbody.innerHTML = '<tr><td colspan="10" style="text-align:center; color:#38bdf8; padding:30px;">' + UI_ICONS.spinner + ' Загрузка полного архива измерений...</td></tr>';
            } else {
                tbody.innerHTML = '<tr><td colspan="10" style="text-align:center; color:#94a3b8; padding:30px;">В этой категории пока нет записей.</td></tr>';
            }
            return;
        }

        filtered.forEach(c => {
            tbody.appendChild(createCycleRow(c));
        });
    }

    let currentCyclesLimit = 10;

    function setCyclesLimit(limit) {
        currentCyclesLimit = limit;
        document.querySelectorAll('[id^="limit-"]').forEach(b => b.classList.remove('active'));
        const btn = document.getElementById('limit-' + limit);
        if (btn) btn.classList.add('active');
        
        if ((limit === 'all' || Number(limit) > 30) && !fullArchiveCyclesData && !isGhPages) {
            loadFullArchive(() => {
                renderMainCyclesTable();
            });
        } else {
            renderMainCyclesTable();
        }
    }

    function renderMainCyclesTable(overrideList) {
        const tbody = document.getElementById('cycles-body');
        const source = overrideList || (fullArchiveCyclesData || allCyclesData);
        if (!tbody || source.length === 0) return;
        tbody.innerHTML = '';
        const list = (currentCyclesLimit === 'all') ? source : source.slice(0, Number(currentCyclesLimit) || 10);
        list.forEach(c => {
            tbody.appendChild(createCycleRow(c));
        });
    }

    
    let historyAbortCtrl = null;

    function updateCyclesTable() {
        if (isGhPages) {
            handleHistoryPayload(mockHistoryData);
            return;
        }
        if (historyAbortCtrl) {
            try { historyAbortCtrl.abort(); } catch (e) {}
        }
        historyAbortCtrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const timer = setTimeout(function() {
            if (historyAbortCtrl) {
                try { historyAbortCtrl.abort(); } catch (e) {}
            }
        }, 4000);

        const opts = historyAbortCtrl ? { signal: historyAbortCtrl.signal } : {};
        fetch('/api/history?limit=30', opts)
            .then(function(r) { return r.json(); })
            .then(function(data) {
                clearTimeout(timer);
                handleHistoryPayload(data);
            })
            .catch(function(err) {
                clearTimeout(timer);
                if (err && (err.name === 'AbortError' || err.message === 'The user aborted a request.')) return;
                console.error('updateCyclesTable error:', err);
            });
    }

    function handleHistoryPayload(data) {
        allCyclesData = data.cycles || [];
        allBlackoutsData = data.blackouts || [];
        
        if (data.summary && data.summary.overall_krv) {
            const badge = document.getElementById('krv-badge');
            const cleanStatus = String(data.summary.krv_status || '').replace(/^[🟢🟡🟠🔴⚪]\s*/, '');
            if (badge) badge.innerText = `КРВ: ${escapeHTML(data.summary.overall_krv)} (${escapeHTML(cleanStatus)})`;
        }

        const countEl = document.getElementById('total-cycles-btn');
        if (countEl) {
            const totalCount = (data.summary && data.summary.total_cycles !== undefined) ? data.summary.total_cycles : (fullArchiveCyclesData ? fullArchiveCyclesData.length : allCyclesData.length);
            countEl.innerText = totalCount;
        }

        // Prepend latest live cycle to fullArchiveCyclesData if loaded
        if (fullArchiveCyclesData && allCyclesData.length > 0) {
            if (allCyclesData[0] && allCyclesData[0].live) {
                if (fullArchiveCyclesData[0] && fullArchiveCyclesData[0].live) {
                    fullArchiveCyclesData[0] = allCyclesData[0];
                } else {
                    fullArchiveCyclesData.unshift(allCyclesData[0]);
                }
            }
        }

        renderMainCyclesTable();
        
        const archModal = document.getElementById('archive-modal');
        if (archModal && archModal.style.display === 'flex') {
            renderArchiveTable(currentArchiveFilter);
        }
    }

    function openAboutModal(tabId) {
        const modal = document.getElementById('about-modal');
        if (modal) {
            modal.style.display = 'flex';
            const targetTab = tabId || 'tab-about';
            const btnKey = targetTab.replace('tab-', '');
            const targetBtn = document.getElementById('tab-btn-' + btnKey);
            if (targetBtn) {
                switchAboutTab(targetTab, targetBtn);
            } else {
                const firstTabBtn = document.getElementById('tab-btn-about');
                if (firstTabBtn) switchAboutTab('tab-about', firstTabBtn);
            }
        }
    }

    function closeAboutModal() {
        const modal = document.getElementById('about-modal');
        if (modal) modal.style.display = 'none';
    }

    let _changelogLoaded = false;
    function loadDynamicChangelog(force) {
        if (_changelogLoaded && !force) return;
        fetch('/api/changelog')
            .then(function(res) {
                if (!res.ok) throw new Error('HTTP ' + res.status);
                return res.json();
            })
            .then(function(data) {
                if (!data || !data.changelog || !Array.isArray(data.changelog) || data.changelog.length === 0) return;
                
                if (data.version_string) {
                    document.querySelectorAll('.about-pro-badge').forEach(function(el) {
                        el.textContent = data.version_string;
                    });
                }
                
                const container = document.getElementById('tab-changelog');
                if (!container) return;

                let html = '';
                data.changelog.forEach(function(item) {
                    const ver = (item.version || '').replace(/^v/, '');
                    const parts = ver.split('.');
                    const major = parseInt(parts[0], 10) || 0;
                    const minor = parseInt(parts[1], 10) || 0;
                    const isPro = (major > 3 || (major === 3 && minor >= 5));
                    const proSuffix = isPro ? ' Pro' : '';
                    const title = item.title ? (' — ' + item.title) : '';
                    const header = 'v' + ver + proSuffix + title;
                    const date = item.date || '';

                    html += '<div class="changelog-card">' +
                        '<div class="changelog-ver">' +
                            '<span>' + escapeHTML(header) + '</span>' +
                            '<span class="changelog-date">' + escapeHTML(date) + '</span>' +
                        '</div>';

                    (item.points || []).forEach(function(pt) {
                        const lead = escapeHTML(pt.lead || '');
                        const desc = escapeHTML(pt.desc || '');
                        html += '<div class="changelog-point"><strong>' + lead + ':</strong> ' + desc + '</div>';
                    });

                    html += '</div>';
                });

                if (html) {
                    container.innerHTML = html;
                    _changelogLoaded = true;
                }
            })
            .catch(function(err) {
                // Silently keep static pre-rendered cards
            });
    }

    function switchAboutTab(tabId, btn) {
        const tabs = ['tab-about', 'tab-faq', 'tab-changelog', 'tab-specs'];
        tabs.forEach(function(t) {
            const el = document.getElementById(t);
            if (el) el.style.display = (t === tabId) ? 'block' : 'none';
        });
        const buttons = document.querySelectorAll('.about-tab-btn');
        buttons.forEach(function(b) {
            b.classList.remove('active');
        });
        if (btn) btn.classList.add('active');

        const tabBody = document.querySelector('.about-tab-body');
        if (tabBody) tabBody.scrollTop = 0;

        if (tabId === 'tab-changelog') {
            loadDynamicChangelog();
        }
    }

    /* ==========================================================================
       APP INTRO SPLASH SCREEN ENGINE (Заставка при входе)
       ========================================================================== */
    function playTechBootChime() {
        if (typeof soundEnabled !== 'undefined' && !soundEnabled) return;
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;
            const ctx = new AudioCtx();
            const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 (Major chord)
            notes.forEach((freq, idx) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.07);
                gain.gain.setValueAtTime(0.0001, ctx.currentTime + idx * 0.07);
                gain.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + idx * 0.07 + 0.03);
                gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.07 + 0.55);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(ctx.currentTime + idx * 0.07);
                osc.stop(ctx.currentTime + idx * 0.07 + 0.6);
            });
        } catch (e) {
            // Audio policy or context not allowed
        }
    }

    function setSplashStep(pct, msg) {
        const progressBar = document.getElementById('splash-progress-bar');
        const statusText = document.getElementById('splash-status-text');
        const statusPct = document.getElementById('splash-status-pct');
        if (progressBar) progressBar.style.width = pct + '%';
        if (statusText) statusText.innerHTML = msg;
        if (statusPct) statusPct.textContent = pct + '%';
    }

    function dismissSplashScreen() {
        if (splashDismissed) return;
        splashDismissed = true;
        splashTimeouts.forEach(clearTimeout);
        splashTimeouts = [];

        const splashEl = document.getElementById('app-splash-screen');
        if (splashEl) {
            setSplashStep(100, 'Система готова к работе');
            splashEl.classList.add('splash-fading');
            setTimeout(function() {
                splashEl.style.display = 'none';
            }, 550);
        }
    }

    function showSplashScreen(force) {
        const splashEl = document.getElementById('app-splash-screen');
        if (!splashEl) return;

        if (!force && localStorage.getItem('fridge_splash_enabled') === 'false') {
            splashEl.style.display = 'none';
            splashDismissed = true;
            return;
        }

        splashDismissed = false;
        splashTimeouts.forEach(clearTimeout);
        splashTimeouts = [];

        splashEl.classList.remove('splash-fading');
        splashEl.style.display = 'flex';
        setSplashStep(12, 'Инициализация подсистем LAN Direct...');

        splashTimeouts.push(setTimeout(function() {
            if (!splashDismissed) setSplashStep(42, 'Синхронизация с ваттметром RMS...');
        }, 320));

        splashTimeouts.push(setTimeout(function() {
            if (!splashDismissed) setSplashStep(72, 'Калибровка термодинамики КРВ...');
        }, 700));

        splashTimeouts.push(setTimeout(function() {
            if (!splashDismissed) setSplashStep(90, 'Подключение AI-ядер TypeSafe & Gemini...');
        }, 1100));

        splashTimeouts.push(setTimeout(function() {
            if (!splashDismissed) {
                setSplashStep(100, 'Система готова к работе');
                playTechBootChime();
            }
        }, 1450));

        splashTimeouts.push(setTimeout(function() {
            if (!splashDismissed) {
                dismissSplashScreen();
            }
        }, 1900));
    }

    function onInitialDataLoaded() {
        if (initialDataArrived) return;
        initialDataArrived = true;
        if (!splashDismissed) {
            setSplashStep(100, 'Данные телеметрии синхронизированы');
            splashTimeouts.push(setTimeout(function() {
                if (!splashDismissed) dismissSplashScreen();
            }, 450));
        }
    }

    window.showSplashScreen = showSplashScreen;
    window.dismissSplashScreen = dismissSplashScreen;

    // Close on Escape key or dismiss splash screen
    document.addEventListener('keydown', function(e) {
        const splashEl = document.getElementById('app-splash-screen');
        if (splashEl && splashEl.style.display !== 'none' && !splashDismissed) {
            if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                dismissSplashScreen();
                return;
            }
        }
        if (e.key === 'Escape') {
            closeAboutModal();
            closeArchiveModal();
            if (typeof closeAnalyticsModal === 'function') closeAnalyticsModal();
            closeSettings();
            closeMobileDrawer();
        }
    });

    setInterval(pollStatus, 3000);
    setInterval(tickLiveTimer, 1000);
    updateSoundButtonUI();
    pollStatus();
    updateCyclesTable();

    // Start intro splash screen on entrance
    showSplashScreen(false);

    // Instant wake-up upon screen unlock, tablet wake, or switching back to tab
    document.addEventListener('visibilitychange', function() {
        if (document.visibilityState === 'visible') {
            pollStatus();
            updateCyclesTable();
        }
    });
    window.addEventListener('focus', function() {
        pollStatus();
        updateCyclesTable();
    });

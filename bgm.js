/*
Music track: Happy Feet by Aetheric
Source: https://freetouse.com/music
Free To Use Music for Video
*/
(function initUthaitaniBgm(global) {
    'use strict';

    if (global.UthaitaniBgm) return;

    const currentScript = document.currentScript;
    const scriptSrc = (currentScript && currentScript.src) || '';
    const rawVol = currentScript && currentScript.dataset ? Number(currentScript.dataset.bgmVolume) : NaN;
    const defaultVolume = Number.isFinite(rawVol) && rawVol > 0 && rawVol <= 1 ? rawVol : 0.22;

    let audioUrl = 'Aetheric - Happy Feet (freetouse.com).mp3';
    if (scriptSrc) {
        try {
            audioUrl = new URL('Aetheric - Happy Feet (freetouse.com).mp3', scriptSrc).href;
        } catch (_) {}
    }

    const BGM_STORAGE_KEY = 'uthaitani_bgm_enabled';
    const BGM_TIME_KEY = 'uthaitani_bgm_time';
    const UNLOCK_EVENTS = ['pointerdown', 'pointerup', 'touchstart', 'click', 'keydown'];

    function getEnabled() {
        try {
            return sessionStorage.getItem(BGM_STORAGE_KEY) !== '0';
        } catch (_) {
            return true;
        }
    }

    function saveEnabled(on) {
        try {
            sessionStorage.setItem(BGM_STORAGE_KEY, on ? '1' : '0');
        } catch (_) {}
    }

    function readSavedTime() {
        try {
            const raw = sessionStorage.getItem(BGM_TIME_KEY);
            const t = raw === null ? NaN : Number(raw);
            return Number.isFinite(t) && t > 0 ? t : 0;
        } catch (_) {
            return 0;
        }
    }

    function saveCurrentTime() {
        try {
            if (!Number.isFinite(bgmAudio.currentTime) || bgmAudio.currentTime <= 0) return;
            sessionStorage.setItem(BGM_TIME_KEY, bgmAudio.currentTime.toFixed(2));
        } catch (_) {}
    }

    let musicEnabled = getEnabled();
    let suspendedByMedia = false;
    const bgmAudio = new Audio(audioUrl);
    bgmAudio.loop = true;
    bgmAudio.preload = 'auto';
    bgmAudio.volume = defaultVolume;

    let timeRestored = false;
    bgmAudio.addEventListener('loadedmetadata', () => {
        if (timeRestored) return;
        timeRestored = true;
        const savedTime = readSavedTime();
        if (savedTime > 0 && Number.isFinite(bgmAudio.duration) && savedTime < bgmAudio.duration - 0.5) {
            try {
                bgmAudio.currentTime = savedTime;
            } catch (_) {}
        }
    });

    let toggleBtn = null;
    let musicIconEl = null;
    let musicLabelEl = null;
    let unlockAttached = false;
    let timeIntervalId = null;

    function ensureFloatingStyles() {
        if (document.getElementById('uthaitaniBgmStyles')) return;
        const style = document.createElement('style');
        style.id = 'uthaitaniBgmStyles';
        style.textContent = `
            .uthaitani-bgm-float {
                position: fixed;
                top: 15px;
                right: 15px;
                z-index: 2010;
                min-height: 46px;
                padding: 8px 16px;
                border-radius: 999px;
                border: 3px solid #C4AEF7;
                background: #F4EEFF;
                color: #4F3693;
                box-shadow: 0 4px 0 #8B6CD9, 0 6px 14px rgba(102, 74, 179, 0.16);
                font-family: 'Mali', 'Prompt', 'Sarabun', sans-serif;
                font-weight: 700;
                font-size: 0.95rem;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                gap: 6px;
                user-select: none;
                -webkit-user-select: none;
                -webkit-tap-highlight-color: transparent;
                touch-action: manipulation;
                transition: transform 0.12s ease, box-shadow 0.12s ease, background-color 0.2s ease;
            }
            .uthaitani-bgm-float:active {
                transform: translateY(3px);
                box-shadow: 0 1px 0 #8B6CD9;
            }
            .uthaitani-bgm-float.is-muted {
                background: #F4F6FA;
                color: #6B748C;
                border-color: #CCD4E3;
                box-shadow: 0 4px 0 #AAB4C8;
            }
            .uthaitani-bgm-float.is-muted:active {
                box-shadow: 0 1px 0 #AAB4C8;
            }
            @media (max-width: 600px) {
                .uthaitani-bgm-float {
                    top: 10px;
                    right: 10px;
                    min-height: 42px;
                    padding: 6px 13px;
                    font-size: 0.88rem;
                }
            }
        `;
        (document.head || document.documentElement).appendChild(style);
    }

    function bindToggleButton() {
        toggleBtn = document.getElementById('musicToggle');
        if (!toggleBtn && document.body) {
            ensureFloatingStyles();
            toggleBtn = document.createElement('button');
            toggleBtn.id = 'musicToggle';
            toggleBtn.type = 'button';
            toggleBtn.className = 'uthaitani-bgm-float';
            toggleBtn.setAttribute('aria-pressed', 'true');
            toggleBtn.innerHTML = '<span id="musicIcon" aria-hidden="true">🎵</span><span id="musicLabel">เพลง: เปิด</span>';
            document.body.appendChild(toggleBtn);
        }
        if (!toggleBtn) return;

        toggleBtn.dataset.bgmToggle = '1';
        musicIconEl = toggleBtn.querySelector('#musicIcon') || document.getElementById('musicIcon');
        musicLabelEl = toggleBtn.querySelector('#musicLabel') || document.getElementById('musicLabel');

        if (!toggleBtn.dataset.bgmBound) {
            toggleBtn.dataset.bgmBound = '1';
            toggleBtn.addEventListener('click', () => {
                toggle();
            });
        }
        updateUI();
    }

    function updateUI() {
        if (!toggleBtn) return;
        toggleBtn.setAttribute('aria-pressed', String(musicEnabled));
        toggleBtn.classList.toggle('is-muted', !musicEnabled);
        if (musicIconEl && musicLabelEl) {
            musicIconEl.textContent = musicEnabled ? '🎵' : '🔇';
            musicLabelEl.textContent = musicEnabled ? 'เพลง: เปิด' : 'เพลง: ปิด';
        } else {
            toggleBtn.textContent = musicEnabled ? '🎵 เพลง: เปิด' : '🔇 เพลง: ปิด';
        }
    }

    function removeUnlockListeners() {
        if (!unlockAttached) return;
        unlockAttached = false;
        UNLOCK_EVENTS.forEach(evt => {
            document.removeEventListener(evt, handleUnlockGesture, true);
        });
    }

    function attachUnlockListeners() {
        if (unlockAttached || !musicEnabled) return;
        unlockAttached = true;
        UNLOCK_EVENTS.forEach(evt => {
            document.addEventListener(evt, handleUnlockGesture, { capture: true, passive: true });
        });
    }

    function handleUnlockGesture(e) {
        if (!musicEnabled) {
            removeUnlockListeners();
            return;
        }
        if (suspendedByMedia) return;
        if (e.type === 'pointerdown' && e.target && e.target.closest && e.target.closest('[data-bgm-toggle="1"]')) {
            return;
        }
        tryPlay().then(playing => {
            if (playing || !musicEnabled) {
                removeUnlockListeners();
            }
        });
    }

    function tryPlay() {
        if (!musicEnabled || suspendedByMedia) {
            try { bgmAudio.pause(); } catch (_) {}
            return Promise.resolve(false);
        }
        if (!bgmAudio.paused) {
            removeUnlockListeners();
            return Promise.resolve(true);
        }
        try {
            const p = bgmAudio.play();
            if (p && typeof p.then === 'function') {
                return p.then(() => {
                    removeUnlockListeners();
                    return true;
                }).catch(() => {
                    attachUnlockListeners();
                    return false;
                });
            }
            removeUnlockListeners();
            return Promise.resolve(true);
        } catch (_) {
            attachUnlockListeners();
            return Promise.resolve(false);
        }
    }

    function setEnabled(on) {
        musicEnabled = Boolean(on);
        if (musicEnabled) suspendedByMedia = false;
        saveEnabled(musicEnabled);
        updateUI();
        if (!musicEnabled) {
            removeUnlockListeners();
            saveCurrentTime();
            try { bgmAudio.pause(); } catch (_) {}
            return Promise.resolve(false);
        }
        return tryPlay();
    }

    function pauseForMedia() {
        suspendedByMedia = true;
        saveCurrentTime();
        try { bgmAudio.pause(); } catch (_) {}
    }

    function resumeAfterMedia() {
        suspendedByMedia = false;
        if (musicEnabled && !document.hidden) {
            return tryPlay();
        }
        return Promise.resolve(false);
    }

    function toggle() {
        return setEnabled(!musicEnabled);
    }

    function start() {
        bindToggleButton();
        attachUnlockListeners();
        tryPlay();

        if (!timeIntervalId) {
            timeIntervalId = global.setInterval(() => {
                if (!bgmAudio.paused && musicEnabled) {
                    saveCurrentTime();
                }
            }, 2000);
        }
    }

    global.addEventListener('pagehide', saveCurrentTime);
    global.addEventListener('beforeunload', saveCurrentTime);
    global.addEventListener('pageshow', () => {
        musicEnabled = getEnabled();
        updateUI();
        if (musicEnabled && !suspendedByMedia) tryPlay();
    });
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            saveCurrentTime();
            try { bgmAudio.pause(); } catch (_) {}
        } else if (musicEnabled && !suspendedByMedia) {
            tryPlay();
        }
    });

    if (document.body) {
        start();
    } else {
        document.addEventListener('DOMContentLoaded', start, { once: true });
    }

    global.UthaitaniBgm = {
        getEnabled: () => musicEnabled,
        setEnabled,
        toggle,
        sync: tryPlay,
        pauseForMedia,
        resumeAfterMedia
    };
})(window);

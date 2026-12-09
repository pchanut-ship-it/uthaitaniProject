(function (global) {
    'use strict';

    const STORAGE_KEY = 'uthaitani_vocab_arcade_v2';
    const LEGACY_STORAGE_KEY = 'uthaitani_vocab_quiz_v1';

    // ===== Inject Shared FX Styles Once =====
    (function ensureFxStyles() {
        if (document.getElementById('vocab-arcade-fx-styles')) return;
        const st = document.createElement('style');
        st.id = 'vocab-arcade-fx-styles';
        st.textContent = `
            .va-float-text {
                position: fixed;
                z-index: 9999;
                pointer-events: none;
                font-family: 'Mali', 'Prompt', sans-serif;
                font-weight: 800;
                font-size: clamp(1.25rem, 2.6vw, 1.9rem);
                text-shadow: 0 3px 0 #ffffff, 0 5px 12px rgba(0,0,0,0.22);
                transform: translate(-50%, -50%) scale(0.7);
                animation: vaFloatUp 0.95s cubic-bezier(0.22, 1, 0.36, 1) forwards;
                white-space: nowrap;
            }
            .va-burst-item {
                position: fixed;
                z-index: 9998;
                pointer-events: none;
                font-size: 1.35rem;
                animation: vaBurstFly 0.65s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            }
            .va-confetti-piece {
                position: fixed;
                top: -14px;
                z-index: 9997;
                pointer-events: none;
                animation: vaConfettiFall linear forwards;
            }
            .va-shake {
                animation: vaShakeAnim 0.42s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
            }
            body.va-fever-active {
                box-shadow: inset 0 0 0 6px rgba(250, 204, 21, 0.85), inset 0 0 42px rgba(255, 107, 157, 0.45);
            }
            .va-comic-pop {
                position: fixed;
                z-index: 10000;
                pointer-events: none;
                font-family: 'Mali', 'Prompt', sans-serif;
                font-weight: 800;
                font-size: clamp(1.35rem, 3vw, 2.15rem);
                padding: 8px 20px;
                border-radius: 999px;
                background: #FFFFFF;
                border: 4px solid currentColor;
                box-shadow: 0 7px 0 currentColor, 0 14px 28px rgba(0, 0, 0, 0.22);
                white-space: nowrap;
                transform: translate(-50%, -50%) scale(0.4) rotate(-8deg);
                animation: vaComicPop 0.95s cubic-bezier(0.22, 1, 0.36, 1) forwards;
            }
            .va-review-backdrop {
                position: fixed;
                inset: 0;
                z-index: 10050;
                background: rgba(15, 23, 42, 0.58);
                backdrop-filter: blur(6px);
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 18px;
                animation: vaFadeIn 0.2s ease-out;
            }
            .va-review-modal {
                width: min(94vw, 560px);
                background: #FFFDF8;
                border: 4px solid #FFD166;
                box-shadow: 0 10px 0 #E0A82E, 0 22px 44px rgba(0, 0, 0, 0.32);
                border-radius: 28px;
                padding: 18px;
                display: flex;
                flex-direction: column;
                gap: 12px;
                font-family: 'Mali', 'Prompt', sans-serif;
                color: #2B3452;
                text-align: center;
            }
            .va-review-scene {
                position: relative;
                width: 100%;
                border-radius: 18px;
                overflow: hidden;
                border: 3px solid #E2E8F0;
                background: #F1F5F9;
            }
            .va-review-scene img {
                width: 100%;
                height: auto;
                display: block;
            }
            .va-review-ring {
                position: absolute;
                border-radius: 50%;
                border: 4px solid #FACC15;
                background: rgba(250, 204, 21, 0.25);
                box-shadow: 0 0 0 3px #FFFFFF, 0 0 22px #FACC15;
                min-width: 32px;
                min-height: 32px;
            }
            .va-review-word {
                font-size: clamp(1.9rem, 4vw, 2.7rem);
                font-weight: 800;
                color: #9A3412;
            }
            .va-review-story {
                font-family: 'Prompt', 'Mali', sans-serif;
                font-size: 0.96rem;
                line-height: 1.6;
                background: #FFFDF5;
                border: 2px solid #FDE68A;
                border-radius: 16px;
                padding: 10px 14px;
                color: #334155;
                text-align: left;
            }
            .va-review-close {
                align-self: center;
                min-height: 48px;
                padding: 8px 28px;
                border-radius: 999px;
                border: 3px solid #FFFFFF;
                background: linear-gradient(180deg, #34C8B4, #1CA392);
                box-shadow: 0 5px 0 #127063;
                color: #FFFFFF;
                font-size: 1.08rem;
                font-weight: 700;
                cursor: pointer;
            }
            @keyframes vaComicPop {
                0% { opacity: 0; transform: translate(-50%, -35%) scale(0.4) rotate(-12deg); }
                22% { opacity: 1; transform: translate(-50%, -55%) scale(1.16) rotate(4deg); }
                42% { opacity: 1; transform: translate(-50%, -60%) scale(1) rotate(-2deg); }
                100% { opacity: 0; transform: translate(-50%, -115%) scale(0.92) rotate(3deg); }
            }
            @keyframes vaFadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            @keyframes vaFloatUp {
                0% { opacity: 0; transform: translate(-50%, -20%) scale(0.6); }
                20% { opacity: 1; transform: translate(-50%, -60%) scale(1.18); }
                100% { opacity: 0; transform: translate(-50%, -175%) scale(0.95); }
            }
            @keyframes vaBurstFly {
                0% { opacity: 1; transform: translate(-50%, -50%) scale(0.5) rotate(0deg); }
                100% { opacity: 0; transform: translate(calc(-50% + var(--va-tx)), calc(-50% + var(--va-ty))) scale(1.25) rotate(var(--va-rot, 40deg)); }
            }
            @keyframes vaConfettiFall {
                0% { transform: translateY(0) rotate(0deg); opacity: 1; }
                100% { transform: translateY(104vh) rotate(720deg); opacity: 0; }
            }
            @keyframes vaShakeAnim {
                0%, 100% { transform: translate3d(0, 0, 0); }
                20% { transform: translate3d(-8px, -3px, 0) rotate(-0.8deg); }
                40% { transform: translate3d(8px, 3px, 0) rotate(0.8deg); }
                60% { transform: translate3d(-6px, 2px, 0) rotate(-0.4deg); }
                80% { transform: translate3d(5px, -2px, 0) rotate(0.4deg); }
            }
        `;
        document.head.appendChild(st);
    })();

    // ===== Utils =====
    const PRAISE_LIST = [
        'เก่งสุดๆ เลย!',
        'สุดยอดมาก!',
        'เยี่ยมยอดกระเทียมดอง!',
        'ปังมากเลยลูก!',
        'ตาไวสมองไวจริงๆ!',
        'ปรบมือให้เลยจ้า!'
    ];
    const ENCOURAGE_LIST = [
        'ไม่เป็นไรนะ ลองใหม่ได้เสมอ!',
        'เกือบถูกแล้ว สู้ๆ นะ!',
        'จำคำนี้ไว้ เดี๋ยวรอบหน้าต้องได้แน่!',
        'ค่อยๆ ดู ค่อยๆ ฟังนะจ๊ะ!'
    ];

    const Utils = {
        shuffle(arr) {
            const copy = arr.slice();
            for (let i = copy.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                const t = copy[i];
                copy[i] = copy[j];
                copy[j] = t;
            }
            return copy;
        },
        escapeHtml(str) {
            return String(str == null ? '' : str)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;');
        },
        randomPraise() {
            return PRAISE_LIST[Math.floor(Math.random() * PRAISE_LIST.length)];
        },
        randomEncourage() {
            return ENCOURAGE_LIST[Math.floor(Math.random() * ENCOURAGE_LIST.length)];
        }
    };

    // ===== Data Module =====
    const rawData = global.VOCAB_GAME_DATA || { books: [], characters: [] };
    const BOOKS = Array.isArray(rawData.books) ? rawData.books : [];
    const CHARACTERS = Array.isArray(rawData.characters) ? rawData.characters : [];
    const ALL_ITEMS = [];
    const UNIQUE_WORDS_SET = new Set();

    BOOKS.forEach(book => {
        (book.scenes || []).forEach(scene => {
            (scene.hotspots || []).forEach(hs => {
                UNIQUE_WORDS_SET.add(hs.word);
                ALL_ITEMS.push({
                    bookId: book.id,
                    bookTitle: book.title,
                    bookShortTitle: book.shortTitle,
                    sceneNumber: scene.sceneNumber,
                    sceneTitle: scene.title,
                    image: scene.image,
                    storyHtml: scene.storyHtml,
                    sceneHotspots: scene.hotspots,
                    word: hs.word,
                    hotspot: hs
                });
            });
        });
    });

    const GLOBAL_UNIQUE_WORDS = Array.from(UNIQUE_WORDS_SET);

    function createDefaultSaved() {
        return {
            bookStars: {},
            masteredWords: [],
            totalCoins: 0,
            bestScores: { quiz: 0, game3d: 0, gameAr: 0, gameArHands: 0 },
            totalRounds: 0,
            hallOfFame: []
        };
    }

    let savedState = createDefaultSaved();

    function loadSaved() {
        try {
            let raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) {
                const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
                if (legacyRaw) {
                    const legacy = JSON.parse(legacyRaw);
                    if (legacy && typeof legacy === 'object') {
                        savedState.bookStars = legacy.bookStars && typeof legacy.bookStars === 'object' ? legacy.bookStars : {};
                        savedState.masteredWords = Array.isArray(legacy.masteredWords) ? legacy.masteredWords : [];
                        savedState.totalRounds = Number(legacy.totalRounds) || 0;
                        savedState.bestScores.quiz = Number(legacy.bestScore) || 0;
                    }
                    persistSaved();
                    return savedState;
                }
            }
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && typeof parsed === 'object') {
                    savedState.bookStars = parsed.bookStars && typeof parsed.bookStars === 'object' ? parsed.bookStars : {};
                    savedState.masteredWords = Array.isArray(parsed.masteredWords) ? parsed.masteredWords : [];
                    savedState.totalCoins = Number(parsed.totalCoins) || 0;
                    savedState.totalRounds = Number(parsed.totalRounds) || 0;
                    const bs = parsed.bestScores && typeof parsed.bestScores === 'object' ? parsed.bestScores : {};
                    savedState.bestScores = {
                        quiz: Number(bs.quiz) || 0,
                        game3d: Number(bs.game3d) || 0,
                        gameAr: Number(bs.gameAr) || 0,
                        gameArHands: Number(bs.gameArHands) || 0
                    };
                    savedState.hallOfFame = Array.isArray(parsed.hallOfFame) ? parsed.hallOfFame : [];
                }
            }
        } catch (_) {}
        return savedState;
    }

    function persistSaved() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(savedState));
        } catch (_) {}
    }

    loadSaved();

    const Data = {
        BOOKS,
        CHARACTERS,
        ALL_ITEMS,
        GLOBAL_UNIQUE_WORDS,
        getSaved() {
            return savedState;
        },
        save() {
            persistSaved();
        },
        recordMastered(word) {
            if (word && !savedState.masteredWords.includes(word)) {
                savedState.masteredWords.push(word);
                persistSaved();
                return true;
            }
            return false;
        },
        addCoins(amount) {
            const val = Math.max(0, Math.round(Number(amount) || 0));
            if (val > 0) {
                savedState.totalCoins += val;
                persistSaved();
            }
            return savedState.totalCoins;
        },
        updateBestScore(modeKey, score) {
            const val = Math.round(Number(score) || 0);
            if (savedState.bestScores[modeKey] === undefined) savedState.bestScores[modeKey] = 0;
            if (val > savedState.bestScores[modeKey]) {
                savedState.bestScores[modeKey] = val;
                persistSaved();
                return true;
            }
            return false;
        },
        saveBookStars(bookId, stars) {
            if (!bookId) return;
            const key = String(bookId);
            const prev = Number(savedState.bookStars[key] || 0);
            if (stars > prev) {
                savedState.bookStars[key] = stars;
                persistSaved();
            }
        },
        incrementRounds() {
            savedState.totalRounds += 1;
            persistSaved();
        },
        getTotalStars() {
            return Object.values(savedState.bookStars).reduce((a, b) => a + (Number(b) || 0), 0);
        },
        recordHallOfFame(modeKey, playerName, score, stars) {
            if (!Array.isArray(savedState.hallOfFame)) savedState.hallOfFame = [];
            const entry = {
                id: Date.now() + '-' + Math.random().toString(36).slice(2, 6),
                name: String(playerName || '').trim().slice(0, 20) || 'นักผจญภัย',
                mode: modeKey || 'quiz',
                score: Math.round(Number(score) || 0),
                stars: Math.max(0, Math.min(3, Number(stars) || 0)),
                date: new Date().toLocaleDateString('th-TH')
            };
            savedState.hallOfFame.push(entry);
            savedState.hallOfFame.sort((a, b) => b.score - a.score);
            savedState.hallOfFame = savedState.hallOfFame.slice(0, 12);
            persistSaved();
            return savedState.hallOfFame;
        },
        getHallOfFame() {
            return Array.isArray(savedState.hallOfFame) ? savedState.hallOfFame.slice() : [];
        },
        clearHallOfFame() {
            savedState.hallOfFame = [];
            persistSaved();
        },
        getScopedItems(scope) {
            if (!scope || scope.type === 'all') return ALL_ITEMS;
            if (scope.type === 'book' && scope.bookId) {
                return ALL_ITEMS.filter(it => it.bookId === Number(scope.bookId));
            }
            if (scope.type === 'range' && Array.isArray(scope.range) && scope.range.length === 2) {
                const minB = Number(scope.range[0]);
                const maxB = Number(scope.range[1]);
                return ALL_ITEMS.filter(it => it.bookId >= minB && it.bookId <= maxB);
            }
            return ALL_ITEMS;
        },
        describeScope(scope) {
            const items = Data.getScopedItems(scope);
            if (scope && scope.type === 'book' && scope.bookId) {
                const b = BOOKS.find(x => x.id === Number(scope.bookId));
                return `${b ? b.title : 'เล่มที่ ' + scope.bookId} (${items.length} จุดคำศัพท์)`;
            }
            if (scope && scope.type === 'range' && Array.isArray(scope.range)) {
                return `เล่มที่ ${scope.range[0]}–${scope.range[1]} (${items.length} จุดคำศัพท์)`;
            }
            return `รวมทุกเล่ม (24 เล่ม · ${items.length} จุดคำศัพท์)`;
        },
        parseScopeFromUrl() {
            try {
                const params = new URLSearchParams(global.location.search);
                const bookParam = parseInt(params.get('book'), 10);
                if (!isNaN(bookParam) && BOOKS.some(b => b.id === bookParam)) {
                    return { type: 'book', bookId: bookParam };
                }
                const scopeParam = params.get('scope');
                if (scopeParam && /^\d+-\d+$/.test(scopeParam)) {
                    const parts = scopeParam.split('-').map(Number);
                    if (parts[0] >= 1 && parts[1] <= 24 && parts[0] <= parts[1]) {
                        return { type: 'range', range: [parts[0], parts[1]] };
                    }
                }
            } catch (_) {}
            return { type: 'all' };
        },
        buildScopeQuery(scope) {
            if (!scope || scope.type === 'all') return '?scope=all';
            if (scope.type === 'book' && scope.bookId) return `?book=${Number(scope.bookId)}`;
            if (scope.type === 'range' && Array.isArray(scope.range)) {
                return `?scope=${Number(scope.range[0])}-${Number(scope.range[1])}`;
            }
            return '?scope=all';
        },
        buildDistractors(answerWord, bookId, count = 3) {
            const targetCount = Math.max(1, count);
            const sameBook = Utils.shuffle(Array.from(new Set(
                ALL_ITEMS.filter(it => it.bookId === bookId && it.word !== answerWord).map(it => it.word)
            )));
            const nearby = Utils.shuffle(Array.from(new Set(
                ALL_ITEMS.filter(it => Math.abs(it.bookId - bookId) <= 2 && it.word !== answerWord).map(it => it.word)
            )));
            const globalPool = Utils.shuffle(GLOBAL_UNIQUE_WORDS.filter(w => w !== answerWord));

            const picked = [answerWord];
            const seen = new Set(picked);
            for (const pool of [sameBook, nearby, globalPool]) {
                for (const w of pool) {
                    if (!seen.has(w)) {
                        seen.add(w);
                        picked.push(w);
                        if (picked.length === targetCount + 1) return Utils.shuffle(picked);
                    }
                }
            }
            return Utils.shuffle(picked);
        },
        buildStoryBlank(storyHtml, targetWord) {
            const escaped = String(targetWord).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const targetRe = new RegExp('<strong>\\s*' + escaped + '\\s*<\\/strong>');
            let replaced = false;
            let htmlWithSlot = String(storyHtml || '').replace(targetRe, () => {
                replaced = true;
                return '[[BLANK_SLOT]]';
            });
            if (!replaced) {
                const plainRe = new RegExp(escaped);
                htmlWithSlot = String(storyHtml || '').replace(plainRe, '[[BLANK_SLOT]]');
            }
            htmlWithSlot = htmlWithSlot.replace(/<\/?strong>/g, '');
            const spokenText = htmlWithSlot.replace('[[BLANK_SLOT]]', ' อะไรเอ่ย ');
            const displayHtml = htmlWithSlot.replace('[[BLANK_SLOT]]', '<span class="blank-slot" id="storyBlankSlot">______</span>');
            return { displayHtml, spokenText };
        }
    };

    // ===== Audio Engine (MP3 BGM + Optional SFX/TTS) =====
    const BGM_STORAGE_KEY = 'uthaitani_bgm_enabled';
    const BGM_TIME_KEY = 'uthaitani_bgm_time';
    const SFX_STORAGE_KEY = 'uthaitani_sfx_enabled';
    const MUSIC_CREDITS = [
        'Music track: Happy Feet by Aetheric',
        'Source: https://freetouse.com/music',
        'Free To Use Music for Video',
        '',
        'Music track: OSAKA by tubebackr & Tetuano',
        'Source: https://freetouse.com/music',
        'Music for Videos (Free Download)'
    ].join('\n');

    let audioCtx = null;
    let currentTrackName = 'menu';
    const bgmTracks = {
        menu: null,
        gameplay: null
    };

    function getBgmPref() {
        try {
            return sessionStorage.getItem(BGM_STORAGE_KEY) !== '0';
        } catch (_) {
            return true;
        }
    }

    function saveBgmPref(on) {
        try {
            sessionStorage.setItem(BGM_STORAGE_KEY, on ? '1' : '0');
        } catch (_) {}
    }

    function readMenuBgmTime() {
        try {
            const raw = sessionStorage.getItem(BGM_TIME_KEY);
            const t = raw === null ? NaN : Number(raw);
            return Number.isFinite(t) && t > 0 ? t : 0;
        } catch (_) {
            return 0;
        }
    }

    function saveMenuBgmTime() {
        try {
            if (currentTrackName !== 'menu') return;
            const el = bgmTracks.menu;
            if (!el || !Number.isFinite(el.currentTime) || el.currentTime <= 0) return;
            sessionStorage.setItem(BGM_TIME_KEY, el.currentTime.toFixed(2));
        } catch (_) {}
    }

    function getSfxPref() {
        try {
            return localStorage.getItem(SFX_STORAGE_KEY) === '1';
        } catch (_) {
            return false;
        }
    }

    function saveSfxPref(on) {
        try {
            localStorage.setItem(SFX_STORAGE_KEY, on ? '1' : '0');
        } catch (_) {}
    }

    function ensureBgmAudio(trackName) {
        if (bgmTracks[trackName]) return bgmTracks[trackName];
        try {
            const src = trackName === 'gameplay' ? 'GamePlayMusic.mp3' : '../../Aetheric - Happy Feet (freetouse.com).mp3';
            const el = new global.Audio(src);
            el.loop = true;
            el.preload = 'auto';
            el.volume = trackName === 'gameplay' ? 0.26 : 0.22;
            if (trackName === 'menu') {
                let restored = false;
                el.addEventListener('loadedmetadata', () => {
                    if (restored) return;
                    restored = true;
                    const saved = readMenuBgmTime();
                    if (saved > 0 && Number.isFinite(el.duration) && saved < el.duration - 0.5) {
                        try { el.currentTime = saved; } catch (_) {}
                    }
                });
            }
            bgmTracks[trackName] = el;
            return el;
        } catch (_) {
            return null;
        }
    }

    function syncBgmPlayback() {
        ['menu', 'gameplay'].forEach(name => {
            const el = bgmTracks[name];
            if (!el) return;
            if (!AudioEngine.musicEnabled || name !== currentTrackName) {
                try { el.pause(); } catch (_) {}
            }
        });
        if (!AudioEngine.musicEnabled) {
            removeBgmUnlockListeners();
            return Promise.resolve(false);
        }
        const active = ensureBgmAudio(currentTrackName);
        if (!active) return Promise.resolve(false);
        if (!active.paused) {
            removeBgmUnlockListeners();
            return Promise.resolve(true);
        }
        try {
            const p = active.play();
            if (p && typeof p.then === 'function') {
                return p.then(() => {
                    removeBgmUnlockListeners();
                    return true;
                }).catch(() => {
                    attachBgmUnlockListeners();
                    return false;
                });
            }
            removeBgmUnlockListeners();
            return Promise.resolve(true);
        } catch (_) {
            attachBgmUnlockListeners();
            return Promise.resolve(false);
        }
    }

    function getCtx() {
        const Ctx = global.AudioContext || global.webkitAudioContext;
        if (!Ctx) return null;
        if (!audioCtx) audioCtx = new Ctx();
        if (audioCtx.state === 'suspended') {
            try { audioCtx.resume(); } catch (_) {}
        }
        return audioCtx;
    }

    function playOsc(freqStart, freqEnd, dur, type = 'triangle', vol = 0.14, delay = 0) {
        if (!AudioEngine.soundEnabled) return;
        try {
            const ctx = getCtx();
            if (!ctx) return;
            const now = ctx.currentTime + delay;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(Math.max(40, freqStart), now);
            if (freqEnd && freqEnd !== freqStart) {
                osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + dur);
            }
            gain.gain.setValueAtTime(0.0001, now);
            gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + dur + 0.03);
        } catch (_) {}
    }

    function playNoiseBurst(dur, filterFreq = 1200, vol = 0.08, delay = 0) {
        if (!AudioEngine.soundEnabled) return;
        try {
            const ctx = getCtx();
            if (!ctx) return;
            const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
            const buf = ctx.createBuffer(1, len, ctx.sampleRate);
            const ch = buf.getChannelData(0);
            for (let i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;
            const src = ctx.createBufferSource();
            src.buffer = buf;
            const flt = ctx.createBiquadFilter();
            flt.type = 'bandpass';
            flt.frequency.value = filterFreq;
            const gain = ctx.createGain();
            const now = ctx.currentTime + delay;
            gain.gain.setValueAtTime(vol, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
            src.connect(flt);
            flt.connect(gain);
            gain.connect(ctx.destination);
            src.start(now);
            src.stop(now + dur + 0.02);
        } catch (_) {}
    }

    const AudioEngine = {
        soundEnabled: getSfxPref(),
        musicEnabled: getBgmPref(),
        setSoundEnabled(on) {
            this.soundEnabled = Boolean(on);
            saveSfxPref(this.soundEnabled);
            if (!this.soundEnabled) {
                try { if ('speechSynthesis' in global) global.speechSynthesis.cancel(); } catch (_) {}
            }
        },
        setMusicEnabled(on) {
            this.musicEnabled = Boolean(on);
            saveBgmPref(this.musicEnabled);
            syncBgmPlayback();
        },
        setTrack(trackName) {
            const next = trackName === 'gameplay' ? 'gameplay' : 'menu';
            if (currentTrackName !== next) {
                currentTrackName = next;
                const el = ensureBgmAudio(next);
                if (el) {
                    try { el.currentTime = 0; } catch (_) {}
                }
            }
            syncBgmPlayback();
        },
        getTrack() {
            return currentTrackName;
        },
        startBgm() {
            syncBgmPlayback();
        },
        stopBgm() {
            ['menu', 'gameplay'].forEach(name => {
                const el = bgmTracks[name];
                if (el) {
                    try { el.pause(); } catch (_) {}
                }
            });
        },
        unlock() {
            getCtx();
            syncBgmPlayback();
        },
        pop() {
            playOsc(340, 880, 0.09, 'sine', 0.16, 0);
        },
        boing() {
            playOsc(190, 420, 0.12, 'triangle', 0.15, 0);
            playOsc(420, 260, 0.16, 'triangle', 0.12, 0.11);
        },
        whoosh() {
            playNoiseBurst(0.16, 1500, 0.08, 0);
            playOsc(520, 220, 0.14, 'sine', 0.07, 0);
        },
        coin() {
            playOsc(987.77, 987.77, 0.08, 'sine', 0.13, 0);
            playOsc(1318.51, 1318.51, 0.22, 'sine', 0.13, 0.07);
        },
        correct() {
            playOsc(523.25, 523.25, 0.12, 'triangle', 0.15, 0);
            playOsc(659.25, 659.25, 0.12, 'triangle', 0.15, 0.07);
            playOsc(783.99, 783.99, 0.14, 'triangle', 0.16, 0.14);
            playOsc(1046.5, 1046.5, 0.25, 'triangle', 0.16, 0.21);
        },
        combo(level = 1) {
            const shift = Math.min(8, Math.max(0, level - 1));
            const base = 523.25 * Math.pow(1.06, shift);
            playOsc(base, base * 1.25, 0.12, 'triangle', 0.15, 0);
            playOsc(base * 1.5, base * 1.5, 0.22, 'sine', 0.15, 0.09);
        },
        fever() {
            [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, idx) => {
                playOsc(f, f, 0.14, 'triangle', 0.14, idx * 0.06);
            });
        },
        wrong() {
            playOsc(320, 210, 0.16, 'sawtooth', 0.07, 0);
            playOsc(220, 150, 0.22, 'triangle', 0.11, 0.12);
        },
        countdown(isGo) {
            if (isGo) playOsc(880, 1174.66, 0.24, 'triangle', 0.16, 0);
            else playOsc(440, 440, 0.12, 'sine', 0.12, 0);
        },
        tick() {
            playOsc(800, 720, 0.05, 'sine', 0.07, 0);
        },
        powerup() {
            [587.33, 739.99, 880, 1174.66].forEach((f, idx) => {
                playOsc(f, f, 0.12, 'sine', 0.13, idx * 0.055);
            });
        },
        bossHit() {
            playNoiseBurst(0.14, 480, 0.14, 0);
            playOsc(240, 90, 0.22, 'sawtooth', 0.11, 0);
            playOsc(783.99, 1046.5, 0.16, 'triangle', 0.13, 0.08);
        },
        fanfare() {
            const notes = [
                [523.25, 0, 0.14],
                [659.25, 0.11, 0.14],
                [783.99, 0.22, 0.14],
                [1046.5, 0.34, 0.28],
                [783.99, 0.52, 0.12],
                [1046.5, 0.64, 0.42]
            ];
            notes.forEach(([f, d, dur]) => playOsc(f, f, dur, 'triangle', 0.16, d));
        },
        speakThai(text, rate = 0.86) {
            if (!this.soundEnabled || !text) return;
            try {
                if (!('speechSynthesis' in global)) return;
                global.speechSynthesis.cancel();
                const utt = new SpeechSynthesisUtterance(String(text));
                utt.lang = 'th-TH';
                utt.rate = rate;
                utt.pitch = 1.08;
                const voices = global.speechSynthesis.getVoices();
                const thVoice = voices.find(v => (v.lang || '').toLowerCase().startsWith('th') && v.name.toLowerCase().includes('female'))
                    || voices.find(v => (v.lang || '').toLowerCase().startsWith('th'));
                if (thVoice) utt.voice = thVoice;
                global.speechSynthesis.speak(utt);
            } catch (_) {}
        }
    };

    if ('speechSynthesis' in global && global.speechSynthesis.onvoiceschanged !== undefined) {
        global.speechSynthesis.onvoiceschanged = () => {
            try { global.speechSynthesis.getVoices(); } catch (_) {}
        };
    }

    // ===== FX Engine =====
    const FX = {
        floatText(x, y, text, color = '#16A34A') {
            const el = document.createElement('div');
            el.className = 'va-float-text';
            el.textContent = text;
            el.style.left = (x || global.innerWidth / 2) + 'px';
            el.style.top = (y || global.innerHeight / 2) + 'px';
            el.style.color = color;
            document.body.appendChild(el);
            setTimeout(() => el.remove(), 980);
        },
        burst(x, y, count = 10, symbols = ['✨', '⭐', '🌟', '💛', '🎈', '🪙']) {
            const cx = x || global.innerWidth / 2;
            const cy = y || global.innerHeight / 2;
            for (let i = 0; i < count; i++) {
                const el = document.createElement('span');
                el.className = 'va-burst-item';
                el.textContent = symbols[i % symbols.length];
                const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
                const dist = 34 + Math.random() * 54;
                el.style.left = cx + 'px';
                el.style.top = cy + 'px';
                el.style.setProperty('--va-tx', Math.round(Math.cos(angle) * dist) + 'px');
                el.style.setProperty('--va-ty', Math.round(Math.sin(angle) * dist) + 'px');
                el.style.setProperty('--va-rot', Math.round((Math.random() - 0.5) * 140) + 'deg');
                document.body.appendChild(el);
                setTimeout(() => el.remove(), 680);
            }
        },
        confetti(count = 65) {
            const colors = ['#FF6B9D', '#4ECDC4', '#FFE66D', '#A06CD5', '#FF8A5C', '#45B7D1', '#7BC950'];
            for (let i = 0; i < count; i++) {
                const c = document.createElement('div');
                c.className = 'va-confetti-piece';
                const size = Math.round(8 + Math.random() * 8);
                c.style.width = size + 'px';
                c.style.height = size + 'px';
                c.style.left = (Math.random() * 100) + '%';
                c.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                c.style.borderRadius = Math.random() > 0.45 ? '50%' : '3px';
                c.style.animationDuration = (1.8 + Math.random() * 1.9) + 's';
                c.style.animationDelay = (Math.random() * 0.9) + 's';
                document.body.appendChild(c);
                setTimeout(() => c.remove(), 4200);
            }
        },
        screenShake(el) {
            const target = el || document.body;
            target.classList.remove('va-shake');
            void target.offsetWidth;
            target.classList.add('va-shake');
            setTimeout(() => target.classList.remove('va-shake'), 460);
        },
        flashFever(active) {
            document.body.classList.toggle('va-fever-active', Boolean(active));
        },
        comicPop(x, y, text, color = '#EA580C') {
            const el = document.createElement('div');
            el.className = 'va-comic-pop';
            el.textContent = text;
            el.style.left = (x || global.innerWidth / 2) + 'px';
            el.style.top = (y || global.innerHeight / 2) + 'px';
            el.style.color = color;
            document.body.appendChild(el);
            setTimeout(() => el.remove(), 980);
        },
        showVisualReviewCard(entry) {
            if (!entry) return;
            const existing = document.getElementById('vaVisualReviewBackdrop');
            if (existing) existing.remove();

            let item = entry.image && entry.hotspot ? entry : null;
            if (!item && entry.word) {
                item = Data.ALL_ITEMS.find(it =>
                    it.word === entry.word &&
                    (!entry.bookId || it.bookId === entry.bookId)
                ) || Data.ALL_ITEMS.find(it => it.word === entry.word) || null;
            }
            const charMatch = !item && entry.word ? Data.CHARACTERS.find(c => c.name === entry.word) : null;

            const backdrop = document.createElement('div');
            backdrop.className = 'va-review-backdrop';
            backdrop.id = 'vaVisualReviewBackdrop';

            const modal = document.createElement('div');
            modal.className = 'va-review-modal';

            const word = Utils.escapeHtml(entry.word || (item && item.word) || '');
            let visualHtml = '';
            let metaText = '';
            let storyBlock = '';

            if (item) {
                metaText = `เล่มที่ ${item.bookId} · ฉากที่ ${item.sceneNumber}`;
                visualHtml = `
                    <div class="va-review-scene">
                        <img src="${item.image}" alt="${word}">
                        <div class="va-review-ring" style="top:${item.hotspot.top}%;left:${item.hotspot.left}%;width:${item.hotspot.width}%;height:${item.hotspot.height}%;"></div>
                    </div>
                `;
                if (item.storyHtml) {
                    storyBlock = `<div class="va-review-story">${item.storyHtml}</div>`;
                }
            } else if (charMatch) {
                metaText = 'ตัวละครในบทเรียน';
                visualHtml = `<img src="${charMatch.image}" alt="${word}" style="width:140px;height:140px;border-radius:50%;object-fit:cover;object-position:center 12%;margin:0 auto;border:4px solid #FFB36B;">`;
                storyBlock = `<div class="va-review-story" style="text-align:center;">${Utils.escapeHtml(charMatch.role)}</div>`;
            }

            modal.innerHTML = `
                <div style="font-size:0.9rem;font-weight:700;color:#1E9485;">${Utils.escapeHtml(metaText)}</div>
                ${visualHtml}
                <div class="va-review-word">${word}</div>
                ${storyBlock}
                <button type="button" class="va-review-close">ปิดหน้าต่าง ✓</button>
            `;

            const close = () => backdrop.remove();
            modal.querySelector('.va-review-close').addEventListener('click', close);
            backdrop.addEventListener('click', (e) => { if (e.target === backdrop) close(); });
            backdrop.appendChild(modal);
            document.body.appendChild(backdrop);
        },
        showMusicCreditModal() {
            const existing = document.getElementById('vaMusicCreditBackdrop');
            if (existing) existing.remove();
            const backdrop = document.createElement('div');
            backdrop.className = 'va-review-backdrop';
            backdrop.id = 'vaMusicCreditBackdrop';
            const modal = document.createElement('div');
            modal.className = 'va-review-modal';
            modal.innerHTML = `
                <div style="font-size:1.25rem;font-weight:700;color:#5B21B6;">🎵 เครดิตเพลงประกอบ (Music Credits)</div>
                <pre style="font-family:'Prompt',sans-serif;font-size:0.9rem;line-height:1.65;background:#F5F3FF;border:2px solid #C4B5FD;border-radius:16px;padding:12px 14px;text-align:left;white-space:pre-wrap;color:#334155;">${Utils.escapeHtml(MUSIC_CREDITS)}</pre>
                <button type="button" class="va-review-close">ปิดหน้าต่าง ✓</button>
            `;
            const close = () => backdrop.remove();
            modal.querySelector('.va-review-close').addEventListener('click', close);
            backdrop.addEventListener('click', (e) => { if (e.target === backdrop) close(); });
            backdrop.appendChild(modal);
            document.body.appendChild(backdrop);
        },
        showHallOfFameModal() {
            const existing = document.getElementById('vaHallOfFameBackdrop');
            if (existing) existing.remove();
            const sv = Data.getSaved();
            const bs = sv.bestScores || {};
            const list = Data.getHallOfFame();
            const modeLabels = { quiz: '🎯 ควิซ', game3d: '🏎️ 3D', gameAr: '🧺 AR', gameArHands: '🙌 AR ยกมือ' };
            const medals = ['🥇', '🥈', '🥉'];

            const rowsHtml = list.length
                ? list.map((row, idx) => `
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border-radius:14px;background:${idx === 0 ? '#FEF3C7' : '#F8FAFC'};border:2px solid ${idx === 0 ? '#F59E0B' : '#E2E8F0'};font-size:0.92rem;">
                        <div style="display:flex;align-items:center;gap:8px;font-weight:700;color:#1E293B;text-align:left;">
                            <span style="min-width:26px;">${medals[idx] || ('#' + (idx + 1))}</span>
                            <span>${Utils.escapeHtml(row.name)}</span>
                            <span style="font-size:0.76rem;padding:2px 8px;border-radius:999px;background:#E0F2FE;color:#0369A1;">${modeLabels[row.mode] || row.mode}</span>
                        </div>
                        <div style="font-weight:800;color:#D97706;white-space:nowrap;">${'⭐'.repeat(row.stars || 0)} ${row.score}</div>
                    </div>
                `).join('')
                : '<div style="padding:16px;border-radius:16px;background:#F8FAFC;color:#64748B;font-size:0.94rem;">ยังไม่มีสถิติบันทึกไว้ ลองเล่นแล้วกด "🏆 บันทึกสถิติ" ตอนจบเกมได้เลย!</div>';

            const backdrop = document.createElement('div');
            backdrop.className = 'va-review-backdrop';
            backdrop.id = 'vaHallOfFameBackdrop';
            const modal = document.createElement('div');
            modal.className = 'va-review-modal';
            modal.innerHTML = `
                <div style="font-size:1.3rem;font-weight:800;color:#B45309;">🏆 บอร์ดสถิติห้องเรียน (Hall of Fame)</div>
                <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;">
                    <div style="background:#FFF7ED;border:2px solid #FDBA74;border-radius:14px;padding:8px;">
                        <div style="font-size:0.78rem;color:#9A3412;">🎯 สูงสุดควิซ</div>
                        <div style="font-size:1.25rem;font-weight:800;color:#EA580C;">${Number(bs.quiz) || 0}</div>
                    </div>
                    <div style="background:#ECFEFF;border:2px solid #67E8F9;border-radius:14px;padding:8px;">
                        <div style="font-size:0.78rem;color:#155E75;">🏎️ สูงสุด 3D</div>
                        <div style="font-size:1.25rem;font-weight:800;color:#0891B2;">${Number(bs.game3d) || 0}</div>
                    </div>
                    <div style="background:#F5F3FF;border:2px solid #C4B5FD;border-radius:14px;padding:8px;">
                        <div style="font-size:0.78rem;color:#5B21B6;">🧺 สูงสุด AR คีบคำ</div>
                        <div style="font-size:1.25rem;font-weight:800;color:#7C3AED;">${Number(bs.gameAr) || 0}</div>
                    </div>
                    <div style="background:#FFF1F2;border:2px solid #F9A8D4;border-radius:14px;padding:8px;">
                        <div style="font-size:0.78rem;color:#9D174D;">🙌 สูงสุด AR ยกมือ</div>
                        <div style="font-size:1.25rem;font-weight:800;color:#DB2777;">${Number(bs.gameArHands) || 0}</div>
                    </div>
                </div>
                <div style="display:flex;flex-direction:column;gap:6px;max-height:240px;overflow-y:auto;">${rowsHtml}</div>
                <button type="button" class="va-review-close">ปิดหน้าต่าง ✓</button>
            `;
            const close = () => backdrop.remove();
            modal.querySelector('.va-review-close').addEventListener('click', close);
            backdrop.addEventListener('click', (e) => { if (e.target === backdrop) close(); });
            backdrop.appendChild(modal);
            document.body.appendChild(backdrop);
        },
        bindAudioButtons(musicBtns, sfxBtns) {
            const toArr = (x) => (Array.isArray(x) ? x : [x]).filter(Boolean);
            const mList = toArr(musicBtns);
            const sList = toArr(sfxBtns);

            function syncAll() {
                const mOn = AudioEngine.musicEnabled;
                mList.forEach(btn => {
                    btn.setAttribute('aria-pressed', String(mOn));
                    btn.classList.toggle('is-muted', !mOn);
                    btn.textContent = mOn ? '🎵 เพลง: เปิด' : '🎵 เพลง: ปิด';
                });
                const sOn = AudioEngine.soundEnabled;
                sList.forEach(btn => {
                    btn.setAttribute('aria-pressed', String(sOn));
                    btn.classList.toggle('is-muted', !sOn);
                    btn.textContent = sOn ? '🔊 เอฟเฟกต์: เปิด' : '🔇 เอฟเฟกต์: ปิด';
                    btn.title = 'เสียงเอฟเฟกต์และเสียงอ่าน (สำหรับอุปกรณ์ที่มีลำโพง/หูฟัง)';
                });
            }

            mList.forEach(btn => {
                btn.dataset.bgmToggle = '1';
                btn.addEventListener('click', () => {
                    AudioEngine.unlock();
                    AudioEngine.setMusicEnabled(!AudioEngine.musicEnabled);
                    syncAll();
                    AudioEngine.pop();
                });
            });
            sList.forEach(btn => {
                btn.addEventListener('click', () => {
                    AudioEngine.unlock();
                    const next = !AudioEngine.soundEnabled;
                    AudioEngine.setSoundEnabled(next);
                    syncAll();
                    if (next) AudioEngine.pop();
                });
            });
            syncAll();
            return syncAll;
        },
        applySmartClueZoom(panLayerEl, ringEl, hotspot, isCloseUp) {
            if (!panLayerEl) return;
            panLayerEl.style.transformOrigin = '0 0';
            if (!isCloseUp || !hotspot) {
                panLayerEl.style.transform = 'translate(0%, 0%) scale(1)';
                if (ringEl) {
                    ringEl.style.borderWidth = '3px';
                    ringEl.style.minWidth = '24px';
                    ringEl.style.minHeight = '24px';
                }
                return;
            }
            const w = Number(hotspot.width) || 12;
            const h = Number(hotspot.height) || 12;
            const cx = (Number(hotspot.left) || 0) + w / 2;
            const cy = (Number(hotspot.top) || 0) + h / 2;
            const scale = Math.max(1.75, Math.min(3.5, 44 / Math.max(w, h, 8)));
            const tx = Math.min(0, Math.max(100 - 100 * scale, 50 - scale * cx));
            const ty = Math.min(0, Math.max(100 - 100 * scale, 50 - scale * cy));
            panLayerEl.style.transform = `translate(${tx.toFixed(2)}%, ${ty.toFixed(2)}%) scale(${scale.toFixed(3)})`;
            if (ringEl) {
                ringEl.style.borderWidth = Math.max(1.4, 3.2 / scale).toFixed(2) + 'px';
                ringEl.style.minWidth = '14px';
                ringEl.style.minHeight = '14px';
            }
        }
    };

    const BGM_UNLOCK_EVENTS = ['pointerdown', 'pointerup', 'touchstart', 'click', 'keydown'];
    let bgmUnlockAttached = false;

    function handleBgmUnlockGesture(e) {
        if (!AudioEngine.musicEnabled) {
            removeBgmUnlockListeners();
            return;
        }
        if (e.type === 'pointerdown' && e.target && e.target.closest && e.target.closest('[data-bgm-toggle="1"]')) {
            return;
        }
        syncBgmPlayback().then(playing => {
            if (playing || !AudioEngine.musicEnabled) {
                removeBgmUnlockListeners();
            }
        });
    }

    function attachBgmUnlockListeners() {
        if (bgmUnlockAttached || !AudioEngine.musicEnabled) return;
        bgmUnlockAttached = true;
        BGM_UNLOCK_EVENTS.forEach(evt => {
            document.addEventListener(evt, handleBgmUnlockGesture, { capture: true, passive: true });
        });
    }

    function removeBgmUnlockListeners() {
        if (!bgmUnlockAttached) return;
        bgmUnlockAttached = false;
        BGM_UNLOCK_EVENTS.forEach(evt => {
            document.removeEventListener(evt, handleBgmUnlockGesture, true);
        });
    }

    global.addEventListener('pagehide', saveMenuBgmTime);
    global.addEventListener('beforeunload', saveMenuBgmTime);
    global.addEventListener('pageshow', () => {
        AudioEngine.musicEnabled = getBgmPref();
        if (AudioEngine.musicEnabled) syncBgmPlayback();
    });
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden && AudioEngine.musicEnabled) {
            syncBgmPlayback();
        }
    });

    global.setInterval(() => {
        const el = bgmTracks.menu;
        if (currentTrackName === 'menu' && el && !el.paused && AudioEngine.musicEnabled) {
            saveMenuBgmTime();
        }
    }, 2000);

    attachBgmUnlockListeners();
    syncBgmPlayback();

    global.VocabArcade = {
        Data,
        Audio: AudioEngine,
        FX,
        Utils,
        MUSIC_CREDITS
    };
})(window);

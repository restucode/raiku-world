const Audio = (() => {
    let ctx = null;
    let masterGain = null;
    let initialized = false;
    let ambientOsc = null;
    let ambientGain = null;
    let currentWorld = '';
    let bgMusic = null;
    let musicPlaying = false;
    let musicVolume = 0.35;

    function init() {
        if (initialized) return;
        try {
            ctx = new (window.AudioContext || window.webkitAudioContext)();
            masterGain = ctx.createGain();
            masterGain.gain.value = 0.3;
            masterGain.connect(ctx.destination);
            initialized = true;
        } catch (e) {  }
        if (!bgMusic) {
            bgMusic = new window.Audio('music/music.mp3');
            bgMusic.loop = true;
            bgMusic.volume = musicVolume;
        }
    }
    function resume() {
        if (ctx && ctx.state === 'suspended') ctx.resume();
        startMusic();
    }
    function startMusic() {
        if (bgMusic && !musicPlaying) {
            bgMusic.play().then(() => { musicPlaying = true; }).catch(() => { });
        }
    }

    function stopMusic() {
        if (bgMusic) {
            bgMusic.pause();
            bgMusic.currentTime = 0;
            musicPlaying = false;
        }
    }

    function toggleMusic() {
        if (musicPlaying) {
            bgMusic.pause();
            musicPlaying = false;
        } else {
            bgMusic.play().then(() => { musicPlaying = true; }).catch(() => { });
        }
    }

    function setMusicVolume(vol) {
        musicVolume = vol;
        if (bgMusic) bgMusic.volume = vol;
    }

    function isMusicPlaying() { return musicPlaying; }

    function playFootstep() {
        if (!initialized) return;
        resume();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = 100 + Math.random() * 60;
        gain.gain.value = 0.05;
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
        osc.connect(gain);
        gain.connect(masterGain);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.08);
    }

    function playDialogueBlip() {
        if (!initialized) return;
        resume();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.value = 400 + Math.random() * 200;
        gain.gain.value = 0.04;
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
        osc.connect(gain);
        gain.connect(masterGain);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.05);
    }

    function playPortalWhoosh() {
        if (!initialized) return;
        resume();
        const noise = ctx.createBufferSource();
        const bufSize = ctx.sampleRate * 0.5;
        const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufSize, 2);
        noise.buffer = buf;
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 800;
        filter.Q.value = 0.5;
        const gain = ctx.createGain();
        gain.gain.value = 0.15;
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(masterGain);
        noise.start(ctx.currentTime);
    }

    function playCollect() {
        if (!initialized) return;
        resume();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523, ctx.currentTime);
        osc.frequency.setValueAtTime(659, ctx.currentTime + 0.08);
        osc.frequency.setValueAtTime(784, ctx.currentTime + 0.16);
        gain.gain.value = 0.08;
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
        osc.connect(gain);
        gain.connect(masterGain);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.3);
    }

    function playAchievement() {
        if (!initialized) return;
        resume();
        const notes = [523, 659, 784, 1047];
        notes.forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.value = freq;
            gain.gain.value = 0.06;
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15 * (i + 1) + 0.2);
            osc.connect(gain);
            gain.connect(masterGain);
            osc.start(ctx.currentTime + 0.12 * i);
            osc.stop(ctx.currentTime + 0.12 * i + 0.3);
        });
    }

    function playQuizCorrect() {
        if (!initialized) return;
        resume();
        [440, 554, 659].forEach((f, i) => {
            const o = ctx.createOscillator(); const g = ctx.createGain();
            o.type = 'sine'; o.frequency.value = f;
            g.gain.value = 0.07; g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1 * (i + 1) + 0.15);
            o.connect(g); g.connect(masterGain);
            o.start(ctx.currentTime + 0.08 * i); o.stop(ctx.currentTime + 0.08 * i + 0.2);
        });
    }

    function playQuizWrong() {
        if (!initialized) return;
        resume();
        const o = ctx.createOscillator(); const g = ctx.createGain();
        o.type = 'sawtooth'; o.frequency.value = 150;
        o.frequency.linearRampToValueAtTime(80, ctx.currentTime + 0.3);
        g.gain.value = 0.06; g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
        o.connect(g); g.connect(masterGain);
        o.start(ctx.currentTime); o.stop(ctx.currentTime + 0.35);
    }
    const worldAmbient = {
        forest: { freq: 110, type: 'sine', filterFreq: 200, vol: 0.02 },
        city: { freq: 82, type: 'triangle', filterFreq: 300, vol: 0.015 },
        lake: { freq: 130, type: 'sine', filterFreq: 150, vol: 0.02 },
        karaoke: { freq: 65, type: 'sawtooth', filterFreq: 400, vol: 0.012 },
        void: { freq: 40, type: 'sawtooth', filterFreq: 100, vol: 0.01 },
    };

    function setWorldAmbient(worldId) {
        if (!initialized || worldId === currentWorld) return;
        currentWorld = worldId;
        resume();
        if (ambientOsc) { try { ambientOsc.stop(); } catch (e) { } }
        if (ambientGain) { try { ambientGain.disconnect(); } catch (e) { } }

        const cfg = worldAmbient[worldId];
        if (!cfg) return;

        ambientOsc = ctx.createOscillator();
        ambientGain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        ambientOsc.type = cfg.type;
        ambientOsc.frequency.value = cfg.freq;
        filter.type = 'lowpass';
        filter.frequency.value = cfg.filterFreq;
        ambientGain.gain.value = cfg.vol;

        ambientOsc.connect(filter);
        filter.connect(ambientGain);
        ambientGain.connect(masterGain);
        ambientOsc.start();
    }
    let lastFootstepTime = 0;
    function footstep() {
        const now = Date.now();
        if (now - lastFootstepTime > 250) {
            lastFootstepTime = now;
            playFootstep();
        }
    }

    return {
        init, resume, footstep,
        playDialogueBlip, playPortalWhoosh, playCollect,
        playAchievement, playQuizCorrect, playQuizWrong,
        setWorldAmbient,
        startMusic, stopMusic, toggleMusic, setMusicVolume, isMusicPlaying
    };
})();

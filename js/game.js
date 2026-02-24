const Game = (() => {
    let canvas, ctx;
    let lastTime = 0;
    let running = false;
    let transitioning = false;
    let playerName = 'Adventurer';
    let charStyle = null;
    let camX = 0, camY = 0;
    const CAM_LERP = 0.08;
    let saveTimer = 0;
    const SAVE_INTERVAL = 30000;
    let voidPortalActive = false;
    let endingTriggered = false;

    const loadingTips = [
        'Deterministic execution means guaranteed outcomes...',
        'Raiku makes Solana inevitable!',
        'Blockspace is a market, not a lottery...',
        'Sub-30ms pre-confirmations are just the beginning...',
        'siQoS: Guaranteed inclusion, not probabilistic fees...',
        'Schedule your execution, don\'t race for it!',
        'JIT for speed, AOT for planning...',
        'Two lines of code to integrate Raiku Lite mode!',
        'Collect $RAIKU tokens hidden in every world!',
        'Press J to open your Knowledge Journal...',
        'Press M to view the World Map...',
        'Talk to all NPCs to become a Raiku Master!',
        'Press P for Photo Mode with cool filters!',
        'Press 1-9 to use emotes!',
    ];

    function initCommon() {
        canvas = document.getElementById('gameCanvas');
        ctx = canvas.getContext('2d');
        resize();
        window.addEventListener('resize', resize);
        ctx.imageSmoothingEnabled = false;
        Audio.init();
    }

    function initInputs() {
        Player.initInput();
        NPC.initInput();
        Dialogue.initInput();
        Journal.initInput();
        WorldMap.initInput();
        Quiz.initInput();
        Emotes.initInput();

        PhotoMode.initInput();
        Ending.initInput();
        window.addEventListener('keydown', e => {
            Audio.resume();
            if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
                if (!Journal.getOpen() && !WorldMap.getOpen() && !Quiz.isActive()
                    && !PhotoMode.isActive()) e.preventDefault();
            }
            if ((e.key === 'e' || e.key === 'E') && !Dialogue.isOpen() && !transitioning
                && !Journal.getOpen() && !WorldMap.getOpen() && !Quiz.isActive()) {
                checkPortal();
            }
            if (e.key === 'n' || e.key === 'N') {
                Audio.toggleMusic();
            }
        });
    }

    function init(pName, pStyle) {
        initCommon();
        playerName = pName;
        charStyle = pStyle;

        Player.init(playerName, charStyle);
        initInputs();
        NPC.loadWorld(Worlds.getCurrentId());
        QuestTracker.generateTokens();
        WorldMap.markVisited(Worlds.getCurrentId());
        Audio.setWorldAmbient(Worlds.getCurrentId());
        Weather.setWorld(Worlds.getCurrentId());

        camX = Player.getCenterX() - canvas.width / 2;
        camY = Player.getCenterY() - canvas.height / 2;

        running = true;
        lastTime = performance.now();
        requestAnimationFrame(gameLoop);
    }
    function loadFromSave(saveData) {
        initCommon();
        playerName = saveData.player.name;
        charStyle = saveData.player.charStyle;

        Worlds.setCurrent(saveData.world);
        Player.init(playerName, charStyle);
        Player.setPositionRaw(saveData.player.x, saveData.player.y);

        initInputs();
        NPC.loadWorld(saveData.world);
        QuestTracker.generateTokens();
        QuestTracker.importState(saveData.tokens);
        QuestTracker.importAchievements(saveData.achievements);
        Journal.importState(saveData.journal);
        WorldMap.importState(saveData.worldmap);
        NPC.importState(saveData.npc);
        Quiz.importState(saveData.quiz);

        Audio.setWorldAmbient(saveData.world);
        Weather.setWorld(saveData.world);

        camX = Player.getCenterX() - canvas.width / 2;
        camY = Player.getCenterY() - canvas.height / 2;

        running = true;
        lastTime = performance.now();
        requestAnimationFrame(gameLoop);
    }

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        if (ctx) ctx.imageSmoothingEnabled = false;
    }

    function gameLoop(time) {
        if (!running) return;
        if (transitioning) {
            requestAnimationFrame(gameLoop);
            return;
        }
        const dt = Math.min(time - lastTime, 50);
        lastTime = time;
        update(dt);
        render();
        requestAnimationFrame(gameLoop);
    }

    function update(dt) {
        const anyOverlay = Journal.getOpen() || WorldMap.getOpen() || Quiz.isActive()
            || Ending.isActive();

        Worlds.update(dt);
        Effects.update(dt);
        Particles.update(dt, canvas.width, canvas.height);
        QuestTracker.update(dt);
        Quiz.update(dt);
        Weather.update(dt, canvas.width, canvas.height);
        Emotes.update(dt);
        PhotoMode.update(dt);
        Glitch.update(dt);
        Ending.update(dt);

        if (!anyOverlay && !Glitch.isActive()) {
            Player.update(dt);
            NPC.update(dt);
            Dialogue.update(dt);
            HUD.update(dt);

            if (Player.isMoving()) Audio.footstep();
        }
        checkVoidPortalUnlock();
        checkEndingTrigger();
        saveTimer += dt;
        if (saveTimer >= SAVE_INTERVAL) {
            saveTimer = 0;
            SaveManager.saveGame();
        }
    }

    function checkVoidPortalUnlock() {
        if (voidPortalActive) return;
        if (NPC.allNPCsTalkedTo() && Quiz.isPassed() && QuestTracker.getTokens() >= 20) {
            voidPortalActive = true;
            const worlds = ['forest', 'city', 'lake', 'karaoke'];
            Effects.startFlash('#8000ff', 0.3, 0.001);
            Effects.startShake(10, 800);
        }
    }

    function checkEndingTrigger() {
        if (endingTriggered) return;
        const voidNPCIds = ['oracle', 'skeptic', 'void_wanderer'];
        const allVoidTalked = voidNPCIds.every(id => NPC.talkedTo().has(id));
        if (allVoidTalked && QuestTracker.getTokens() >= 30) {
            endingTriggered = true;
            setTimeout(() => Ending.start(), 2000);
        }
    }

    function render() {
        const W = canvas.width;
        const H = canvas.height;
        const wWidth = Worlds.getWidth();
        const wHeight = Worlds.getHeight();
        let targetCamX = Player.getCenterX() - W / 2;
        let targetCamY = Player.getCenterY() - H / 2;
        targetCamX = Math.max(0, Math.min(targetCamX, wWidth - W));
        targetCamY = Math.max(0, Math.min(targetCamY, wHeight - H));
        if (wWidth < W) targetCamX = -(W - wWidth) / 2;
        if (wHeight < H) targetCamY = -(H - wHeight) / 2;

        camX += (targetCamX - camX) * CAM_LERP;
        camY += (targetCamY - camY) * CAM_LERP;
        const shake = Effects.getShakeOffset();
        const renderCamX = camX + shake.x;
        const renderCamY = camY + shake.y;

        ctx.fillStyle = '#0a0a1e';
        ctx.fillRect(0, 0, W, H);
        ctx.imageSmoothingEnabled = false;

        Worlds.render(ctx, renderCamX, renderCamY, W, H);
        Particles.renderFootsteps(ctx, renderCamX, renderCamY);
        QuestTracker.renderTokens(ctx, renderCamX, renderCamY);
        NPC.render(ctx, renderCamX, renderCamY);
        Player.render(ctx, renderCamX, renderCamY);
        Emotes.render(ctx, renderCamX, renderCamY);
        Particles.renderParticles(ctx);
        Weather.render(ctx, W, H);
        Effects.renderDayNight(ctx, W, H);
        if (!PhotoMode.isActive()) {
            HUD.render(ctx, W, H);
            QuestTracker.renderQuestTracker(ctx, W);
            QuestTracker.renderPopup(ctx, W);
            Emotes.renderHint(ctx, W, H);
        }

        Dialogue.render(ctx, W, H);
        Effects.renderFlash(ctx, W, H);
        Journal.render(ctx, W, H);
        WorldMap.render(ctx, W, H);
        Quiz.render(ctx, W, H);

        PhotoMode.render(ctx, W, H);
        Glitch.render(ctx, W, H);
        Ending.render(ctx, W, H);
    }

    function checkPortal() {
        const tileX = Player.getTileX();
        const tileY = Player.getTileY();
        const portal = Worlds.getPortalAt(tileX, tileY);
        if (portal) {
            if (portal.target === 'void') {
                transitioning = true;
                Glitch.start(() => {
                    doWorldTransition(portal.target, portal.label);
                });
            } else {
                transitionToWorld(portal.target, portal.label);
            }
        }
    }

    function transitionToWorld(worldId, worldLabel) {
        transitioning = true;

        Effects.startShake(6, 400);
        Effects.startFlash('#c0fe38', 0.4, 0.002);
        Audio.playPortalWhoosh();

        const loadEl = document.getElementById('loading');
        const loadName = document.getElementById('loadWorldName');
        const loadTip = document.getElementById('loadTip');
        loadEl.style.display = 'flex';
        loadName.textContent = 'Traveling to ' + worldLabel + '...';
        loadTip.textContent = loadingTips[Math.floor(Math.random() * loadingTips.length)];

        Dialogue.close();
        Journal.close();
        WorldMap.close();

        setTimeout(() => {
            doWorldTransition(worldId, worldLabel);
        }, 700);
    }

    function doWorldTransition(worldId, worldLabel) {
        Worlds.setCurrent(worldId);
        const w = Worlds.getCurrent();
        Player.setPosition(w.spawnX, w.spawnY);
        NPC.loadWorld(worldId);
        HUD.resetControls();
        SpriteGen.clearCache();
        Particles.clear();
        WorldMap.markVisited(worldId);
        Audio.setWorldAmbient(worldId);
        Weather.setWorld(worldId);

        camX = Player.getCenterX() - canvas.width / 2;
        camY = Player.getCenterY() - canvas.height / 2;
        SaveManager.saveGame();

        const loadEl = document.getElementById('loading');
        setTimeout(() => {
            loadEl.style.display = 'none';
            transitioning = false;
            lastTime = performance.now();
            Effects.startFlash('#fff', 0.3, 0.003);
        }, 800);
    }

    function getCamX() { return camX; }
    function getCamY() { return camY; }
    function isVoidUnlocked() { return voidPortalActive; }

    return { init, loadFromSave, getCamX, getCamY, isVoidUnlocked };
})();

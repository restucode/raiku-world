const QuestTracker = (() => {
    let tokens = 0;
    let collectedTokenIds = new Set();
    let worldTokens = {}; // worldId -> [{x, y, id, collected}]

    function generateTokens() {
        worldTokens = {};
        const worlds = ['forest', 'city', 'lake', 'karaoke'];
        worlds.forEach(wId => {
            const wDef = Worlds.worldDefs[wId];
            const toks = [];
            const rng = mulberry32(wId.charCodeAt(0) * 137);
            for (let i = 0; i < 8; i++) {
                let tx, ty, attempts = 0;
                do {
                    tx = 2 + Math.floor(rng() * (wDef.cols - 4));
                    ty = 2 + Math.floor(rng() * (wDef.rows - 4));
                    attempts++;
                } while (isTokenBlocked(wDef, wId, tx, ty) && attempts < 50);
                if (attempts < 50) {
                    toks.push({ x: tx, y: ty, id: `${wId}_${i}`, collected: false });
                }
            }
            worldTokens[wId] = toks;
        });
    }

    function isTokenBlocked(wDef, wId, tx, ty) {
        const tile = wDef.map[ty] && wDef.map[ty][tx];
        if (tile === undefined) return true;
        const solids = { forest: { 1: 1, 3: 1, 5: 1, 6: 1, 7: 1 }, city: { 1: 1, 3: 1, 5: 1, 7: 1 }, lake: { 1: 1, 3: 1, 5: 1, 7: 1 }, karaoke: { 1: 1, 5: 1, 7: 1 } };
        return !!solids[wId][tile] || tile === 8;
    }

    function mulberry32(a) {
        return function () {
            a |= 0; a = a + 0x6D2B79F5 | 0;
            let t = Math.imul(a ^ a >>> 15, 1 | a);
            t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
            return ((t ^ t >>> 14) >>> 0) / 4294967296;
        };
    }

    function checkCollection(px, py) {
        const wId = Worlds.getCurrentId();
        const toks = worldTokens[wId] || [];
        for (const tok of toks) {
            if (tok.collected) continue;
            const tx = tok.x * Worlds.T + 16;
            const ty = tok.y * Worlds.T + 16;
            if (Math.hypot(px - tx, py - ty) < 24) {
                tok.collected = true;
                collectedTokenIds.add(tok.id);
                tokens++;
                Audio.playCollect();
                checkAchievements();
                return true;
            }
        }
        return false;
    }

    function renderTokens(ctx, camX, camY) {
        const wId = Worlds.getCurrentId();
        const toks = worldTokens[wId] || [];
        const bob = Math.sin(Date.now() / 300) * 3;
        const glow = 0.5 + Math.sin(Date.now() / 500) * 0.3;

        for (const tok of toks) {
            if (tok.collected) continue;
            const x = tok.x * Worlds.T - camX + 8;
            const y = tok.y * Worlds.T - camY + 6 + bob;
            ctx.globalAlpha = glow * 0.3;
            ctx.fillStyle = '#c0fe38';
            ctx.beginPath(); ctx.arc(x + 8, y + 8, 14, 0, Math.PI * 2); ctx.fill();
            ctx.globalAlpha = 1;
            ctx.fillStyle = '#f1c40f';
            ctx.beginPath(); ctx.arc(x + 8, y + 8, 7, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#c0fe38';
            ctx.font = 'bold 8px monospace';
            ctx.textAlign = 'center';
            ctx.fillText('$', x + 8, y + 11);
            ctx.strokeStyle = '#d4ac0d'; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.arc(x + 8, y + 8, 7, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.globalAlpha = 1;
    }
    const achievementDefs = [
        { id: 'first_contact', title: 'First Contact', desc: 'Talk to your first NPC', icon: '💬', check: () => Journal.getEntryCount() >= 1 },
        { id: 'explorer', title: 'Explorer', desc: 'Visit 2 worlds', icon: '🧭', check: () => Object.values(WorldMap.visited).filter(Boolean).length >= 2 },
        { id: 'world_traveler', title: 'World Traveler', desc: 'Visit all 4 worlds', icon: '🌍', check: () => Object.values(WorldMap.visited).filter(Boolean).length >= 4 },
        { id: 'collector_5', title: 'Token Hunter', desc: 'Collect 5 $RAIKU tokens', icon: '💰', check: () => tokens >= 5 },
        { id: 'collector_20', title: 'Raiku Rich', desc: 'Collect 20 $RAIKU tokens', icon: '💎', check: () => tokens >= 20 },
        { id: 'scholar', title: 'Raiku Scholar', desc: 'Talk to 8 NPCs', icon: '📖', check: () => Journal.getEntryCount() >= 8 },
        { id: 'master', title: 'Raiku Master', desc: 'Talk to all 16 NPCs', icon: '🏆', check: () => Journal.getEntryCount() >= 16 },
        { id: 'quiz_pass', title: 'Quiz Whiz', desc: 'Pass the Raiku quiz', icon: '🧠', check: () => Quiz.isPassed() },
    ];

    let unlockedAchievements = new Set();
    let achievementPopup = null;
    let popupTimer = 0;

    function checkAchievements() {
        for (const ach of achievementDefs) {
            if (unlockedAchievements.has(ach.id)) continue;
            if (ach.check()) {
                unlockedAchievements.add(ach.id);
                showPopup(ach);
                Audio.playAchievement();
            }
        }
    }

    function showPopup(ach) {
        achievementPopup = ach;
        popupTimer = 4000;
    }
    function getQuests() {
        const wId = Worlds.getCurrentId();
        const wTokens = worldTokens[wId] || [];
        const totalTokens = wTokens.length;
        const collectedInWorld = wTokens.filter(t => t.collected).length;

        return [
            {
                text: 'Talk to all NPCs in ' + Worlds.getCurrent().name,
                progress: Math.min(1, Journal.getEntryCount() / 16),
                done: Journal.getEntryCount() >= 16
            },
            {
                text: 'Collect tokens (' + collectedInWorld + '/' + totalTokens + ')',
                progress: totalTokens > 0 ? collectedInWorld / totalTokens : 0,
                done: collectedInWorld >= totalTokens && totalTokens > 0
            },
            {
                text: 'Explore all worlds (' + Object.values(WorldMap.visited).filter(Boolean).length + '/4)',
                progress: Object.values(WorldMap.visited).filter(Boolean).length / 4,
                done: Object.values(WorldMap.visited).filter(Boolean).length >= 4
            }
        ];
    }

    function update(dt) {
        if (popupTimer > 0) popupTimer -= dt;
        checkCollection(Player.getCenterX(), Player.getCenterY());
        checkAchievements();
    }

    function renderPopup(ctx, W) {
        if (!achievementPopup || popupTimer <= 0) return;

        const alpha = popupTimer < 1000 ? popupTimer / 1000 : (popupTimer > 3500 ? (4000 - popupTimer) / 500 : 1);
        ctx.globalAlpha = alpha;

        const pw = 280, ph = 56;
        const px = W / 2 - pw / 2, py = 70;

        ctx.fillStyle = 'rgba(10,10,30,0.9)';
        ctx.beginPath(); ctx.roundRect(px, py, pw, ph, 10); ctx.fill();
        ctx.strokeStyle = '#c0fe38'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(px, py, pw, ph, 10); ctx.stroke();

        ctx.fillStyle = '#c0fe38';
        ctx.font = '8px "Press Start 2P", monospace';
        ctx.textAlign = 'left';
        ctx.fillText('🏆 Achievement Unlocked!', px + 12, py + 18);
        ctx.fillStyle = '#ecf0f1';
        ctx.font = '7px "Press Start 2P", monospace';
        ctx.fillText(achievementPopup.icon + ' ' + achievementPopup.title, px + 12, py + 34);
        ctx.fillStyle = '#7f8c8d';
        ctx.font = '6px "Press Start 2P", monospace';
        ctx.fillText(achievementPopup.desc, px + 12, py + 47);

        ctx.globalAlpha = 1;
    }

    function renderQuestTracker(ctx, W) {
        const quests = getQuests();
        const qx = W - 280, qy = 185;

        ctx.fillStyle = 'rgba(10,10,30,0.6)';
        ctx.beginPath(); ctx.roundRect(qx, qy, 260, 20 + quests.length * 34, 6); ctx.fill();

        ctx.fillStyle = '#c0fe38';
        ctx.font = '8px "Press Start 2P", monospace';
        ctx.textAlign = 'left';
        ctx.fillText('QUESTS', qx + 10, qy + 14);

        quests.forEach((q, i) => {
            const y = qy + 26 + i * 34;
            ctx.fillStyle = q.done ? '#45a049' : '#bdc3c7';
            ctx.font = '7px "Press Start 2P", monospace';
            ctx.fillText((q.done ? '✓ ' : '○ ') + q.text, qx + 10, y);
            ctx.fillStyle = '#1a1a2e';
            ctx.fillRect(qx + 10, y + 5, 236, 7);
            ctx.fillStyle = q.done ? '#45a049' : '#c0fe38';
            ctx.fillRect(qx + 10, y + 5, 236 * q.progress, 7);
        });
    }

    function getTokens() { return tokens; }
    function exportState() {
        const collected = [];
        for (const [wId, toks] of Object.entries(worldTokens)) {
            for (const tok of toks) {
                if (tok.collected) collected.push(tok.id);
            }
        }
        return { count: tokens, collected };
    }

    function importState(state) {
        if (!state) return;
        tokens = state.count || 0;
        collectedTokenIds = new Set(state.collected || []);
        for (const [wId, toks] of Object.entries(worldTokens)) {
            for (const tok of toks) {
                if (collectedTokenIds.has(tok.id)) tok.collected = true;
            }
        }
    }

    function exportAchievements() {
        return Array.from(unlockedAchievements);
    }

    function importAchievements(arr) {
        if (!arr) return;
        unlockedAchievements = new Set(arr);
    }
    function addToken(count) { tokens += count; }

    return {
        generateTokens, update, getTokens, addToken, checkAchievements,
        renderTokens, renderPopup, renderQuestTracker,
        get achievementDefs() { return achievements; },
        get unlockedAchievements() { return unlockedAchievements; },
        exportState, importState, exportAchievements, importAchievements
    };
})();

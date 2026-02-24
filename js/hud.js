const HUD = (() => {
    let showControls = true;
    let controlsTimer = 8000;

    function update(dt) {
        if (showControls && controlsTimer > 0) {
            controlsTimer -= dt;
            if (controlsTimer <= 0) showControls = false;
        }
    }

    function render(ctx, canvasW, canvasH) {
        const T = Worlds.T;
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const dateStr = now.toLocaleDateString([], { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });

        const panelW = 260;
        const panelH = 66;
        const panelX = 16, panelY = 16;

        ctx.fillStyle = 'rgba(10,10,30,0.75)';
        ctx.beginPath(); ctx.roundRect(panelX, panelY, panelW, panelH, 8); ctx.fill();
        ctx.strokeStyle = '#c0fe38';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(panelX, panelY, panelW, panelH, 8); ctx.stroke();
        ctx.fillStyle = '#c0fe38';
        ctx.font = '18px "Press Start 2P", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(timeStr, panelX + panelW / 2, panelY + 26);
        ctx.fillStyle = '#ecf0f1';
        ctx.font = '9px "Press Start 2P", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(dateStr, panelX + panelW / 2, panelY + 48);
        const wName = Worlds.getCurrent().name;
        ctx.font = '13px "Press Start 2P", monospace';
        const wnW = ctx.measureText(wName).width + 24;
        const wnX = canvasW / 2 - wnW / 2;
        ctx.fillStyle = 'rgba(10,10,30,0.7)';
        ctx.beginPath(); ctx.roundRect(wnX, 8, wnW, 34, 4); ctx.fill();
        ctx.strokeStyle = '#c0fe38'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.roundRect(wnX, 8, wnW, 34, 4); ctx.stroke();
        ctx.fillStyle = '#c0fe38';
        ctx.textAlign = 'center';
        ctx.fillText(wName, canvasW / 2, 32);
        const pName = Player.getName();
        ctx.fillStyle = 'rgba(10,10,30,0.6)';
        ctx.font = '10px "Press Start 2P", monospace';
        const tokenStr = '  💰 ' + QuestTracker.getTokens() + ' $RAIKU';
        const pnW = ctx.measureText(pName + tokenStr).width + 20;
        ctx.beginPath(); ctx.roundRect(panelX, panelY + panelH + 6, pnW, 26, 4); ctx.fill();
        ctx.fillStyle = '#c0fe38';
        ctx.textAlign = 'left';
        ctx.fillText(pName, panelX + 8, panelY + panelH + 23);
        ctx.fillStyle = '#f1c40f';
        ctx.fillText(tokenStr, panelX + 8 + ctx.measureText(pName).width, panelY + panelH + 23);
        const jCount = Journal.getEntryCount();
        ctx.fillStyle = 'rgba(10,10,30,0.5)';
        const infoW = 210;
        ctx.beginPath(); ctx.roundRect(panelX, panelY + panelH + 36, infoW, 20, 4); ctx.fill();
        ctx.fillStyle = '#7f8c8d';
        ctx.font = '8px "Press Start 2P", monospace';
        ctx.fillText(`📖 ${jCount} entries | [J] [M]`, panelX + 6, panelY + panelH + 50);
        const w = Worlds.getCurrent();
        const mmSize = 140;
        const mmX = canvasW - mmSize - 20;
        const mmY = 16;

        ctx.fillStyle = 'rgba(210, 180, 120, 0.85)';
        ctx.beginPath(); ctx.roundRect(mmX - 8, mmY - 8, mmSize + 16, mmSize + 26, 6); ctx.fill();
        ctx.strokeStyle = '#8b6914';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(mmX - 8, mmY - 8, mmSize + 16, mmSize + 26, 6); ctx.stroke();

        ctx.fillStyle = '#5d4e37';
        ctx.font = '9px "Press Start 2P", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('MAP', mmX + mmSize / 2, mmY + mmSize + 12);

        const scaleX = mmSize / (w.cols * T);
        const scaleY = mmSize / (w.rows * T);
        const worldId = Worlds.getCurrentId();
        for (let r = 0; r < w.rows; r++) {
            for (let c = 0; c < w.cols; c++) {
                const tile = w.map[r][c];
                ctx.fillStyle = getMinimapColor(worldId, tile);
                ctx.fillRect(mmX + c * T * scaleX, mmY + r * T * scaleY, Math.ceil(T * scaleX), Math.ceil(T * scaleY));
            }
        }
        const wId = Worlds.getCurrentId();
        for (const p of w.portals) {
            ctx.fillStyle = '#c0fe38';
            ctx.fillRect(mmX + p.x * T * scaleX - 2, mmY + p.y * T * scaleY - 2, 5, 5);
        }
        const npcs = NPC.activeNPCs();
        for (const npc of npcs) {
            ctx.fillStyle = '#f39c12';
            ctx.fillRect(mmX + npc.px * scaleX - 2, mmY + npc.py * scaleY - 2, 4, 4);
        }
        ctx.fillStyle = '#e74c3c';
        const px = mmX + Player.getX() * scaleX;
        const py = mmY + Player.getY() * scaleY;
        ctx.fillRect(px - 3, py - 3, 6, 6);
        if (Math.sin(Date.now() / 300) > 0) {
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 1;
            ctx.strokeRect(px - 4, py - 4, 8, 8);
        }
        const musX = canvasW - 170, musY = canvasH - 40;
        ctx.fillStyle = 'rgba(10,10,30,0.6)';
        ctx.beginPath(); ctx.roundRect(musX, musY, 150, 24, 4); ctx.fill();
        ctx.font = '7px "Press Start 2P", monospace';
        ctx.textAlign = 'left';
        ctx.fillStyle = Audio.isMusicPlaying() ? '#c0fe38' : '#7f8c8d';
        ctx.fillText(Audio.isMusicPlaying() ? '🎵 Music ON [N]' : '🔇 Music OFF [N]', musX + 8, musY + 16);
        if (showControls) {
            const alpha = controlsTimer < 2000 ? controlsTimer / 2000 : 1;
            ctx.globalAlpha = alpha;
            const chX = canvasW / 2;
            const chY = canvasH - 80;
            ctx.fillStyle = 'rgba(0,0,0,0.7)';
            ctx.beginPath(); ctx.roundRect(chX - 320, chY - 16, 640, 48, 6); ctx.fill();
            ctx.fillStyle = '#c0fe38';
            ctx.font = '7px "Press Start 2P", monospace';
            ctx.textAlign = 'center';
            ctx.fillText('WASD: Move | E: Talk/Portal | J: Journal | M: Map', chX, chY + 2);
            ctx.fillStyle = '#7f8c8d';
            ctx.fillText('P: Photo | N: Music | 1-9: Emotes', chX, chY + 18);
            ctx.globalAlpha = 1;
        }
    }

    function getMinimapColor(worldId, tile) {
        switch (worldId) {
            case 'forest':
                switch (tile) {
                    case 0: return '#45a049'; case 1: return '#1a6b1a'; case 2: return '#c9a96e';
                    case 3: return '#2980b9'; case 4: return '#55bf5a'; case 5: return '#0d3d0d';
                    case 6: return '#228b22'; case 7: return '#7f8c8d'; case 8: return '#c0fe38';
                    default: return '#45a049';
                }
            case 'city':
                switch (tile) {
                    case 0: return '#5d6d7e'; case 1: return '#2c3e50'; case 2: return '#4a4a4a';
                    case 3: return '#2980b9'; case 4: return '#f1c40f'; case 5: return '#283747';
                    case 8: return '#c0fe38'; default: return '#5d6d7e';
                }
            case 'lake':
                switch (tile) {
                    case 0: return '#45a049'; case 1: return '#1a6b1a'; case 2: return '#f0e0a0';
                    case 3: return '#2980b9'; case 4: return '#55bf5a'; case 5: return '#0d3d0d';
                    case 6: return '#689f38'; case 7: return '#1a5276'; case 8: return '#c0fe38';
                    default: return '#45a049';
                }
            case 'karaoke':
                switch (tile) {
                    case 0: return '#1a1a2e'; case 1: return '#0d0d1a'; case 2: return '#4a4a4a';
                    case 3: return '#5d1049'; case 4: return '#f1c40f'; case 5: return '#1a0a2e';
                    case 8: return '#c0fe38'; default: return '#1a1a2e';
                }
            case 'void':
                switch (tile) {
                    case 0: return '#0d0d1a'; case 1: return '#050510'; case 2: return '#1a0a2e';
                    case 3: return '#0a0020'; case 4: return '#c0fe38'; case 5: return '#020208';
                    case 7: return '#000008'; case 8: return '#c0fe38';
                    default: return '#0d0d1a';
                }
            default: return '#333';
        }
    }

    function resetControls() {
        showControls = true;
        controlsTimer = 6000;
    }

    return { update, render, resetControls };
})();

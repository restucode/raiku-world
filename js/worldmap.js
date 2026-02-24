const WorldMap = (() => {
    let isOpen = false;
    let visited = { forest: true, city: false, lake: false, karaoke: false };

    function markVisited(worldId) { visited[worldId] = true; }
    function toggle() { isOpen = !isOpen; }
    function close() { isOpen = false; }
    function getOpen() { return isOpen; }

    const worldPositions = {
        forest: { x: 0.3, y: 0.3, color: '#45a049', icon: '🌲' },
        city: { x: 0.7, y: 0.3, color: '#5d6d7e', icon: '🏙️' },
        lake: { x: 0.7, y: 0.7, color: '#2980b9', icon: '🌊' },
        karaoke: { x: 0.3, y: 0.7, color: '#e91e63', icon: '🎤' },
    };

    const connections = [
        ['forest', 'city'], ['forest', 'lake'], ['forest', 'karaoke'],
        ['city', 'lake'], ['city', 'karaoke'], ['lake', 'karaoke']
    ];

    function render(ctx, W, H) {
        if (!isOpen) return;

        ctx.fillStyle = 'rgba(10,10,30,0.92)';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#c0fe38';
        ctx.font = '14px "Press Start 2P", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('🗺️ WORLD MAP', W / 2, 40);
        ctx.fillStyle = '#7f8c8d';
        ctx.font = '7px "Press Start 2P", monospace';
        ctx.fillText('[M] Close  |  Current: ' + Worlds.getCurrent().name, W / 2, 58);

        const cx = W / 2, cy = H / 2;
        const radius = Math.min(W, H) * 0.28;
        ctx.strokeStyle = '#2a2a5e';
        ctx.lineWidth = 2;
        for (const [a, b] of connections) {
            const pa = worldPositions[a], pb = worldPositions[b];
            const ax = cx + (pa.x - 0.5) * radius * 2.4;
            const ay = cy + (pa.y - 0.5) * radius * 2.2;
            const bx = cx + (pb.x - 0.5) * radius * 2.4;
            const by = cy + (pb.y - 0.5) * radius * 2.2;
            ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
        }
        const currentId = Worlds.getCurrentId();
        for (const [id, pos] of Object.entries(worldPositions)) {
            const wx = cx + (pos.x - 0.5) * radius * 2.4;
            const wy = cy + (pos.y - 0.5) * radius * 2.2;
            const isActive = id === currentId;
            const isVisited = visited[id];
            const nodeR = isActive ? 42 : 36;
            if (isActive) {
                const grad = ctx.createRadialGradient(wx, wy, 0, wx, wy, nodeR + 20);
                grad.addColorStop(0, 'rgba(192,254,56,0.3)');
                grad.addColorStop(1, 'rgba(192,254,56,0)');
                ctx.fillStyle = grad;
                ctx.fillRect(wx - nodeR - 20, wy - nodeR - 20, (nodeR + 20) * 2, (nodeR + 20) * 2);
            }
            ctx.fillStyle = isVisited ? pos.color : '#2a2a3e';
            ctx.beginPath(); ctx.arc(wx, wy, nodeR, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = isActive ? '#c0fe38' : (isVisited ? pos.color : '#4a4a6e');
            ctx.lineWidth = isActive ? 3 : 2;
            ctx.beginPath(); ctx.arc(wx, wy, nodeR, 0, Math.PI * 2); ctx.stroke();
            ctx.font = '20px serif';
            ctx.textAlign = 'center';
            ctx.fillText(pos.icon, wx, wy + 7);
            const wDef = Worlds.worldDefs[id];
            ctx.fillStyle = isActive ? '#c0fe38' : (isVisited ? '#ecf0f1' : '#5d6d7e');
            ctx.font = '8px "Press Start 2P", monospace';
            ctx.fillText(wDef.name, wx, wy + nodeR + 18);
            if (!isVisited) {
                ctx.fillStyle = '#5d6d7e';
                ctx.font = '6px "Press Start 2P", monospace';
                ctx.fillText('???', wx, wy + nodeR + 30);
            } else if (isActive) {
                ctx.fillStyle = '#c0fe38';
                ctx.font = '6px "Press Start 2P", monospace';
                ctx.fillText('⬤ YOU ARE HERE', wx, wy + nodeR + 30);
            } else {
                ctx.fillStyle = '#45a049';
                ctx.font = '6px "Press Start 2P", monospace';
                ctx.fillText('✓ Visited', wx, wy + nodeR + 30);
            }
        }
        const visitedCount = Object.values(visited).filter(Boolean).length;
        ctx.fillStyle = '#7f8c8d';
        ctx.font = '7px "Press Start 2P", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`Worlds explored: ${visitedCount}/4`, W / 2, H - 30);
    }

    function initInput() {
        window.addEventListener('keydown', e => {
            if (e.key === 'm' || e.key === 'M') {
                if (!Dialogue.isOpen() && !Journal.getOpen() && !Quiz.isActive()) toggle();
            }
        });
    }
    function exportState() { return { ...visited }; }
    function importState(state) {
        if (!state) return;
        for (const key of Object.keys(visited)) {
            if (state[key] !== undefined) visited[key] = state[key];
        }
    }

    return { markVisited, toggle, close, getOpen, render, initInput, visited, exportState, importState };
})();

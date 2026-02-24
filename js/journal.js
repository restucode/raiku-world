const Journal = (() => {
    let isOpen = false;
    let entries = []; // { npcName, topic, text, world, timestamp }
    let scrollY = 0;
    const SCROLL_SPEED = 4;

    function addEntry(npcName, dialogue, world) {
        if (entries.find(e => e.npcName === npcName && e.world === world)) return;
        entries.push({
            npcName,
            topic: dialogue[0].substring(0, 50) + '...',
            text: dialogue.join(' '),
            world,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        });
    }

    function toggle() { isOpen = !isOpen; scrollY = 0; }
    function close() { isOpen = false; }
    function getOpen() { return isOpen; }
    function getEntryCount() { return entries.length; }

    function render(ctx, W, H) {
        if (!isOpen) return;
        ctx.fillStyle = 'rgba(10,10,30,0.92)';
        ctx.fillRect(0, 0, W, H);
        const mx = 60, my = 40;
        const fw = W - mx * 2, fh = H - my * 2;
        ctx.fillStyle = 'rgba(18,18,42,0.98)';
        ctx.beginPath(); ctx.roundRect(mx, my, fw, fh, 12); ctx.fill();
        ctx.strokeStyle = '#c0fe38'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(mx, my, fw, fh, 12); ctx.stroke();
        ctx.fillStyle = '#c0fe38';
        ctx.font = '14px "Press Start 2P", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('📖 KNOWLEDGE JOURNAL', W / 2, my + 30);

        ctx.fillStyle = '#7f8c8d';
        ctx.font = '7px "Press Start 2P", monospace';
        ctx.fillText(`${entries.length} entries learned  |  [J] Close  |  [↑↓] Scroll`, W / 2, my + 48);
        ctx.save();
        ctx.beginPath();
        ctx.rect(mx + 10, my + 60, fw - 20, fh - 80);
        ctx.clip();

        const lineH = 14;
        let y = my + 70 - scrollY;

        if (entries.length === 0) {
            ctx.fillStyle = '#5d6d7e';
            ctx.font = '9px "Press Start 2P", monospace';
            ctx.textAlign = 'center';
            ctx.fillText('No entries yet. Talk to NPCs to learn!', W / 2, y + 40);
        }

        for (const entry of entries) {
            ctx.fillStyle = '#c0fe38';
            ctx.font = '9px "Press Start 2P", monospace';
            ctx.textAlign = 'left';
            ctx.fillText(`● ${entry.npcName}  [${entry.world}]`, mx + 20, y);
            ctx.fillStyle = '#5d6d7e';
            ctx.font = '6px "Press Start 2P", monospace';
            ctx.textAlign = 'right';
            ctx.fillText(entry.timestamp, mx + fw - 20, y);

            y += lineH;
            ctx.fillStyle = '#bdc3c7';
            ctx.font = '7px "Press Start 2P", monospace';
            ctx.textAlign = 'left';
            const words = entry.text.split(' ');
            let line = '';
            const maxW = fw - 60;
            for (const word of words) {
                const test = line ? line + ' ' + word : word;
                if (ctx.measureText(test).width > maxW && line) {
                    ctx.fillText(line, mx + 30, y);
                    y += lineH - 2;
                    line = word;
                } else { line = test; }
            }
            if (line) { ctx.fillText(line, mx + 30, y); y += lineH; }
            y += 8;
            ctx.strokeStyle = '#2a2a5e'; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(mx + 20, y - 4); ctx.lineTo(mx + fw - 20, y - 4); ctx.stroke();
            y += 4;
        }

        ctx.restore();
    }

    function handleInput(key) {
        if (!isOpen) return;
        if (key === 'ArrowUp') scrollY = Math.max(0, scrollY - SCROLL_SPEED * 10);
        if (key === 'ArrowDown') scrollY += SCROLL_SPEED * 10;
    }

    function initInput() {
        window.addEventListener('keydown', e => {
            if (e.key === 'j' || e.key === 'J') {
                if (!Dialogue.isOpen() && !WorldMap.getOpen() && !Quiz.isActive()) toggle();
            }
            if (isOpen) { handleInput(e.key); e.preventDefault(); }
        });
    }
    function exportState() {
        return entries.map(e => ({ npcName: e.npcName, topic: e.topic, text: e.text, world: e.world, timestamp: e.timestamp }));
    }

    function importState(state) {
        if (!state || !Array.isArray(state)) return;
        entries = state;
    }

    return { addEntry, toggle, close, getOpen, getEntryCount, render, initInput, exportState, importState };
})();

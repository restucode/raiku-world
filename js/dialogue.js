const Dialogue = (() => {
    let open = false;
    let pages = [];
    let pageIndex = 0;
    let charIndex = 0;
    let charTimer = 0;
    let currentName = '';
    let npcType = '';
    let isCustom = false;
    let customId = '';
    const CHAR_SPEED = 22;
    let fullyRevealed = false;

    function start(name, type, dialoguePages, custom, cId) {
        open = true;
        currentName = name;
        npcType = type;
        isCustom = !!custom;
        customId = cId || '';
        pages = dialoguePages;
        pageIndex = 0;
        charIndex = 0;
        charTimer = 0;
        fullyRevealed = false;
    }

    function advance() {
        if (!open) return;
        if (!fullyRevealed) {
            charIndex = pages[pageIndex].length;
            fullyRevealed = true;
            return;
        }
        pageIndex++;
        if (pageIndex >= pages.length) { close(); }
        else { charIndex = 0; charTimer = 0; fullyRevealed = false; }
    }

    function close() { open = false; pages = []; pageIndex = 0; charIndex = 0; }

    function update(dt) {
        if (!open || fullyRevealed) return;
        charTimer += dt;
        if (charTimer >= CHAR_SPEED) {
            charTimer = 0; charIndex++;
            if (charIndex % 3 === 0) Audio.playDialogueBlip();
            if (charIndex >= pages[pageIndex].length) fullyRevealed = true;
        }
    }

    function render(ctx, canvasW, canvasH) {
        if (!open) return;

        const boxW = Math.min(canvasW - 40, 660);
        const boxH = 155;
        const boxX = (canvasW - boxW) / 2;
        const boxY = canvasH - boxH - 20;
        ctx.fillStyle = 'rgba(10, 10, 30, 0.93)';
        ctx.beginPath(); ctx.roundRect(boxX, boxY, boxW, boxH, 8); ctx.fill();
        ctx.strokeStyle = '#c0fe38';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(boxX, boxY, boxW, boxH, 8); ctx.stroke();
        ctx.font = 'bold 12px "Press Start 2P", monospace';
        const nameW = ctx.measureText(currentName).width + 24;
        ctx.fillStyle = '#c0fe38';
        ctx.beginPath(); ctx.roundRect(boxX + 12, boxY - 14, Math.max(nameW, 90), 28, 4); ctx.fill();
        ctx.fillStyle = '#0a0a1e';
        ctx.textAlign = 'left';
        ctx.fillText(currentName, boxX + 20, boxY + 4);
        ctx.imageSmoothingEnabled = false;
        if (isCustom && customId) {
            const portrait = SpriteGen.customNpcSprite(customId, 0);
            ctx.drawImage(portrait, boxX + boxW - 75, boxY - 35, 56, 70);
        } else {
            const portrait = SpriteGen.npcSprite(npcType, 0);
            ctx.drawImage(portrait, boxX + boxW - 70, boxY - 30, 48, 64);
        }
        ctx.imageSmoothingEnabled = false;
        const text = pages[pageIndex].substring(0, charIndex);
        ctx.fillStyle = '#ecf0f1';
        ctx.font = '10px "Press Start 2P", monospace';
        ctx.textAlign = 'left';

        const maxW = boxW - 44;
        const lines = wrapText(ctx, text, maxW);
        const lineH = 18;
        for (let i = 0; i < Math.min(lines.length, 6); i++) {
            ctx.fillText(lines[i], boxX + 20, boxY + 34 + i * lineH);
        }
        if (fullyRevealed) {
            const blink = Math.sin(Date.now() / 200) > 0;
            if (blink) {
                ctx.fillStyle = '#c0fe38';
                ctx.font = '9px "Press Start 2P", monospace';
                ctx.textAlign = 'right';
                const hint = pageIndex < pages.length - 1 ? '▼ NEXT' : '✕ CLOSE';
                ctx.fillText(hint, boxX + boxW - 16, boxY + boxH - 10);
            }
        }
        ctx.fillStyle = '#7f8c8d';
        ctx.font = '8px "Press Start 2P", monospace';
        ctx.textAlign = 'right';
        ctx.fillText(`${pageIndex + 1}/${pages.length}`, boxX + boxW - 16, boxY + 16);
    }

    function wrapText(ctx, text, maxWidth) {
        const words = text.split(' ');
        const lines = [];
        let line = '';
        for (const word of words) {
            const test = line ? line + ' ' + word : word;
            if (ctx.measureText(test).width > maxWidth && line) {
                lines.push(line); line = word;
            } else { line = test; }
        }
        if (line) lines.push(line);
        return lines;
    }

    function isOpen() { return open; }

    function initInput() {
        window.addEventListener('keydown', e => {
            if (open && (e.key === 'Enter' || e.key === ' ' || e.key === 'e' || e.key === 'E' || e.key === 'Escape')) {
                e.preventDefault();
                advance();
            }
        });
    }

    return { start, advance, close, update, render, isOpen, initInput };
})();

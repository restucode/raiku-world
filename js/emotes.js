const Emotes = (() => {
    const EMOTE_COUNT = 9;
    const emoteImages = [];
    let loaded = false;
    for (let i = 1; i <= EMOTE_COUNT; i++) {
        const img = new Image();
        img.src = `emot/${i}.png`;
        emoteImages.push(img);
    }

    let activeEmote = null; // { img, timer, offsetY, alpha, scale }
    const EMOTE_DURATION = 2500;
    const FLOAT_SPEED = 0.025;
    const EMOTE_SIZE = 40; // Display size

    function trigger(index) {
        if (index < 0 || index >= EMOTE_COUNT) return;
        const img = emoteImages[index];
        if (!img || !img.complete) return;
        activeEmote = {
            img: img,
            timer: EMOTE_DURATION,
            offsetY: 0,
            alpha: 1,
            scale: 0,
        };
    }

    function update(dt) {
        if (!activeEmote) return;
        activeEmote.timer -= dt;
        activeEmote.offsetY -= FLOAT_SPEED * dt;
        const progress = 1 - activeEmote.timer / EMOTE_DURATION;
        if (progress < 0.12) {
            activeEmote.scale = progress / 0.12;
        } else if (progress > 0.7) {
            activeEmote.scale = (1 - progress) / 0.3;
            activeEmote.alpha = (1 - progress) / 0.3;
        } else {
            activeEmote.scale = 1;
        }

        if (activeEmote.timer <= 0) activeEmote = null;
    }

    function render(ctx, camX, camY) {
        if (!activeEmote) return;

        const px = Player.getCenterX() - camX;
        const py = Player.getY() - camY + activeEmote.offsetY - 30;
        const size = EMOTE_SIZE * activeEmote.scale;

        ctx.globalAlpha = activeEmote.alpha;
        ctx.drawImage(activeEmote.img, px - size / 2, py - size / 2, size, size);
        ctx.globalAlpha = 1;
    }

    function renderHint(ctx, W, H) {
        const barX = 16, barY = H - 48;
        const iconSize = 20;
        const spacing = 26;
        const totalW = EMOTE_COUNT * spacing + 12;

        ctx.fillStyle = 'rgba(10,10,30,0.7)';
        ctx.beginPath(); ctx.roundRect(barX, barY, totalW, 34, 6); ctx.fill();
        ctx.strokeStyle = 'rgba(192,254,56,0.3)';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.roundRect(barX, barY, totalW, 34, 6); ctx.stroke();

        for (let i = 0; i < EMOTE_COUNT; i++) {
            const x = barX + 8 + i * spacing;
            const y = barY + 4;
            ctx.fillStyle = '#7f8c8d';
            ctx.font = '5px "Press Start 2P", monospace';
            ctx.textAlign = 'center';
            ctx.fillText(String(i + 1), x + iconSize / 2, y + 8);
            const img = emoteImages[i];
            if (img && img.complete) {
                ctx.globalAlpha = 0.8;
                ctx.drawImage(img, x + 1, y + 10, iconSize - 2, iconSize - 2);
                ctx.globalAlpha = 1;
            }
        }
    }

    function initInput() {
        window.addEventListener('keydown', e => {
            if (Dialogue.isOpen() || Journal.getOpen() || WorldMap.getOpen()
                || Quiz.isActive()) return;
            const num = parseInt(e.key);
            if (num >= 1 && num <= EMOTE_COUNT) trigger(num - 1);
        });
    }

    return { update, render, renderHint, initInput, trigger };
})();

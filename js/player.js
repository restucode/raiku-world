const Player = (() => {
    const W = 24, H = 32;
    const SPEED = 150;
    let x = 0, y = 0;
    let dir = 'down';
    let frame = 0;
    let frameTimer = 0;
    let moving = false;
    let charStyle = null;
    let name = 'Adventurer';

    const keys = {};

    function init(pName, pStyle) {
        name = pName;
        charStyle = pStyle;
        const w = Worlds.getCurrent();
        x = w.spawnX * Worlds.T + 4;
        y = w.spawnY * Worlds.T;
    }

    function initInput() {
        window.addEventListener('keydown', e => {
            keys[e.key.toLowerCase()] = true;
            keys[e.code] = true;
        });
        window.addEventListener('keyup', e => {
            keys[e.key.toLowerCase()] = false;
            keys[e.code] = false;
        });
    }

    function update(dt) {
        if (Dialogue.isOpen()) return;

        let dx = 0, dy = 0;
        if (keys['w'] || keys['ArrowUp']) { dy = -1; dir = 'up'; }
        if (keys['s'] || keys['ArrowDown']) { dy = 1; dir = 'down'; }
        if (keys['a'] || keys['ArrowLeft']) { dx = -1; dir = 'left'; }
        if (keys['d'] || keys['ArrowRight']) { dx = 1; dir = 'right'; }

        moving = dx !== 0 || dy !== 0;

        if (moving) {
            if (dx !== 0 && dy !== 0) { dx *= 0.707; dy *= 0.707; }

            const newX = x + dx * SPEED * (dt / 1000);
            const newY = y + dy * SPEED * (dt / 1000);

            const hitL = 4, hitR = W - 4, hitT = 16, hitB = H;

            if (!collidesAt(newX, y, hitL, hitR, hitT, hitB)) x = newX;
            if (!collidesAt(x, newY, hitL, hitR, hitT, hitB)) y = newY;

            const wW = Worlds.getWidth();
            const wH = Worlds.getHeight();
            x = Math.max(0, Math.min(x, wW - W));
            y = Math.max(0, Math.min(y, wH - H));

            frameTimer += dt;
            if (frameTimer > 160) { frameTimer = 0; frame = (frame + 1) % 4; }
        } else {
            frame = 0; frameTimer = 0;
        }
    }

    function collidesAt(px, py, l, r, t, b) {
        const T = Worlds.T;
        const corners = [[px + l, py + t], [px + r - 1, py + t], [px + l, py + b - 1], [px + r - 1, py + b - 1]];
        for (const [cx, cy] of corners) {
            if (Worlds.isSolid(Math.floor(cx / T), Math.floor(cy / T))) return true;
        }
        return false;
    }

    function render(ctx, camX, camY) {
        const sprite = SpriteGen.playerSprite(dir, frame, charStyle);
        ctx.drawImage(sprite, Math.round(x - camX), Math.round(y - camY));
    }

    function setPosition(tileX, tileY) {
        x = tileX * Worlds.T + 4;
        y = tileY * Worlds.T;
    }

    function getX() { return x; }
    function getY() { return y; }
    function getCenterX() { return x + W / 2; }
    function getCenterY() { return y + H / 2; }
    function getTileX() { return Math.floor((x + W / 2) / Worlds.T); }
    function getTileY() { return Math.floor((y + H / 2) / Worlds.T); }
    function isMoving() { return moving; }
    function getName() { return name; }
    function getCharStyle() { return charStyle; }

    return {
        init, initInput, update, render, setPosition,
        setPositionRaw: (px, py) => { x = px; y = py; },
        getX, getY, getCenterX, getCenterY, getTileX, getTileY,
        isMoving, getName, getCharStyle, W, H
    };
})();

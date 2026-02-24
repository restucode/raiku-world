const Effects = (() => {
    function getDayNightAlpha() {
        const h = new Date().getHours();
        const m = new Date().getMinutes();
        const t = h + m / 60;
        if (t >= 7 && t < 18) return 0; // daytime, no overlay
        if (t >= 18 && t < 19) return (t - 18) * 0.45; // sunset
        if (t >= 19 || t < 5) return 0.45; // night
        if (t >= 5 && t < 6) return 0.45; // pre-dawn
        if (t >= 6 && t < 7) return 0.45 * (1 - (t - 6)); // sunrise
        return 0;
    }

    function getDayNightColor() {
        const h = new Date().getHours();
        if (h >= 18 || h < 6) return 'rgba(10, 10, 50, '; // blue night
        if (h >= 6 && h < 7) return 'rgba(255, 150, 50, '; // warm sunrise
        if (h >= 17 && h < 18) return 'rgba(255, 100, 30, '; // sunset
        return 'rgba(0, 0, 0, '; // neutral
    }

    function renderDayNight(ctx, w, h) {
        const alpha = getDayNightAlpha();
        if (alpha <= 0.01) return;
        const color = getDayNightColor();
        ctx.fillStyle = color + alpha + ')';
        ctx.fillRect(0, 0, w, h);
        if (alpha > 0.2) {
            const world = Worlds.getCurrent();
            const camX = Game.getCamX ? Game.getCamX() : 0;
            const camY = Game.getCamY ? Game.getCamY() : 0;
            for (const p of world.portals) {
                const px = p.x * Worlds.T - camX + 16;
                const py = p.y * Worlds.T - camY + 16;
                const grad = ctx.createRadialGradient(px, py, 0, px, py, 60);
                grad.addColorStop(0, 'rgba(192,254,56,0.2)');
                grad.addColorStop(1, 'rgba(192,254,56,0)');
                ctx.fillStyle = grad;
                ctx.fillRect(px - 60, py - 60, 120, 120);
            }
        }
    }
    let shakeIntensity = 0;
    let shakeDuration = 0;
    let shakeTimer = 0;
    let shakeOffX = 0, shakeOffY = 0;

    function startShake(intensity, duration) {
        shakeIntensity = intensity;
        shakeDuration = duration;
        shakeTimer = 0;
    }

    function updateShake(dt) {
        if (shakeDuration <= 0) { shakeOffX = 0; shakeOffY = 0; return; }
        shakeTimer += dt;
        if (shakeTimer >= shakeDuration) {
            shakeDuration = 0;
            shakeOffX = 0; shakeOffY = 0;
            return;
        }
        const decay = 1 - shakeTimer / shakeDuration;
        shakeOffX = (Math.random() - 0.5) * shakeIntensity * 2 * decay;
        shakeOffY = (Math.random() - 0.5) * shakeIntensity * 2 * decay;
    }

    function getShakeOffset() { return { x: shakeOffX, y: shakeOffY }; }
    let flashAlpha = 0;
    let flashColor = '#fff';
    let flashDecay = 0;

    function startFlash(color, alpha, decay) {
        flashColor = color || '#fff';
        flashAlpha = alpha || 0.5;
        flashDecay = decay || 0.003;
    }

    function updateFlash(dt) {
        if (flashAlpha > 0) flashAlpha -= flashDecay * dt;
        if (flashAlpha < 0) flashAlpha = 0;
    }

    function renderFlash(ctx, w, h) {
        if (flashAlpha <= 0.01) return;
        ctx.globalAlpha = flashAlpha;
        ctx.fillStyle = flashColor;
        ctx.fillRect(0, 0, w, h);
        ctx.globalAlpha = 1;
    }

    function update(dt) {
        updateShake(dt);
        updateFlash(dt);
    }

    return {
        renderDayNight, renderFlash,
        startShake, getShakeOffset, startFlash,
        update
    };
})();

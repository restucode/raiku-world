const Glitch = (() => {
    let active = false;
    let phase = 0; // 0=glitch, 1=error, 2=fade-in
    let timer = 0;
    let onComplete = null;
    let glitchSlices = [];

    function start(callback) {
        active = true;
        phase = 0;
        timer = 0;
        onComplete = callback;
        glitchSlices = [];
        for (let i = 0; i < 15; i++) {
            glitchSlices.push({
                y: Math.random(),
                h: 0.02 + Math.random() * 0.08,
                offsetX: (-20 + Math.random() * 40),
                r: Math.random() * 255 | 0,
                g: Math.random() * 255 | 0,
                b: Math.random() * 255 | 0,
            });
        }
    }

    function update(dt) {
        if (!active) return;
        timer += dt;

        if (phase === 0 && timer > 1500) {
            phase = 1; timer = 0; // Error screen
        }
        if (phase === 1 && timer > 2500) {
            phase = 2; timer = 0; // Fade to void
        }
        if (phase === 2 && timer > 1500) {
            active = false;
            if (onComplete) onComplete();
        }
    }

    function render(ctx, W, H) {
        if (!active) return;

        if (phase === 0) {
            const intensity = Math.min(1, timer / 1000);
            for (const slice of glitchSlices) {
                const sy = slice.y * H;
                const sh = slice.h * H;
                const ox = slice.offsetX * intensity * (1 + Math.sin(timer / 50) * 2);

                ctx.fillStyle = `rgba(${slice.r},${slice.g},${slice.b},${0.1 * intensity})`;
                ctx.fillRect(ox, sy, W, sh);
            }
            if (Math.random() < 0.3 * intensity) {
                ctx.fillStyle = `rgba(255,255,255,${0.15 * Math.random()})`;
                ctx.fillRect(0, 0, W, H);
            }
            if (timer > 500) {
                const shake = Math.sin(timer / 30) * 5 * intensity;
                ctx.font = '12px "Press Start 2P", monospace';
                ctx.textAlign = 'center';
                ctx.fillStyle = 'rgba(255,0,0,0.5)';
                ctx.fillText('ERROR', W / 2 + shake, H / 2);
                ctx.fillStyle = 'rgba(0,255,0,0.5)';
                ctx.fillText('ERROR', W / 2 - shake, H / 2 + 2);
                ctx.fillStyle = 'rgba(0,0,255,0.5)';
                ctx.fillText('ERROR', W / 2, H / 2 - shake);
            }
            for (let i = 0; i < 100 * intensity; i++) {
                const nx = Math.random() * W;
                const ny = Math.random() * H;
                ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.3})`;
                ctx.fillRect(nx, ny, 2, 1);
            }
        }

        if (phase === 1) {
            ctx.fillStyle = '#0a0a1e';
            ctx.fillRect(0, 0, W, H);

            const flicker = Math.sin(timer / 200) > 0 ? 1 : 0.7;
            ctx.globalAlpha = flicker;

            ctx.fillStyle = '#e74c3c';
            ctx.font = '16px "Press Start 2P", monospace';
            ctx.textAlign = 'center';
            ctx.fillText('⚠ SYSTEM ERROR', W / 2, H / 2 - 60);

            ctx.fillStyle = '#bdc3c7';
            ctx.font = '8px "Press Start 2P", monospace';
            ctx.fillText('FATAL: Execution layer breach detected', W / 2, H / 2 - 30);
            ctx.fillText('Consensus violation at block 0x' + (timer * 137 | 0).toString(16).toUpperCase(), W / 2, H / 2 - 12);

            if (timer > 800) {
                ctx.fillStyle = '#c0fe38';
                ctx.font = '7px "Press Start 2P", monospace';
                ctx.fillText('> Attempting recovery...', W / 2, H / 2 + 15);
            }
            if (timer > 1400) {
                ctx.fillText('> Raiku execution layer responding...', W / 2, H / 2 + 32);
            }
            if (timer > 2000) {
                ctx.fillStyle = '#45a049';
                ctx.fillText('> ACCESS GRANTED: Entering The Void...', W / 2, H / 2 + 49);
            }
            if (Math.sin(timer / 300) > 0) {
                ctx.fillStyle = '#c0fe38';
                ctx.fillRect(W / 2 + 160, H / 2 + 42, 8, 12);
            }

            ctx.globalAlpha = 1;
        }

        if (phase === 2) {
            const alpha = 1 - timer / 1500;
            ctx.fillStyle = `rgba(255,255,255,${Math.max(0, alpha)})`;
            ctx.fillRect(0, 0, W, H);
        }
    }

    function isActive() { return active; }

    return { start, update, render, isActive };
})();

const PhotoMode = (() => {
    let active = false;
    let filterIndex = 0;
    let showUI = true;
    let flashTimer = 0;

    const filters = [
        { name: 'None', apply: () => { } },
        {
            name: 'Cinematic', apply: (ctx, W, H) => {
                ctx.fillStyle = 'rgba(0,0,0,0.85)';
                ctx.fillRect(0, 0, W, H * 0.12);
                ctx.fillRect(0, H * 0.88, W, H * 0.12);
                ctx.fillStyle = 'rgba(255,180,50,0.05)';
                ctx.fillRect(0, 0, W, H);
            }
        },
        {
            name: 'Noir', apply: (ctx, W, H) => {
                ctx.fillStyle = 'rgba(0,0,30,0.3)';
                ctx.fillRect(0, 0, W, H);
                const grad = ctx.createRadialGradient(W / 2, H / 2, W * 0.3, W / 2, H / 2, W * 0.7);
                grad.addColorStop(0, 'rgba(0,0,0,0)');
                grad.addColorStop(1, 'rgba(0,0,0,0.6)');
                ctx.fillStyle = grad;
                ctx.fillRect(0, 0, W, H);
            }
        },
        {
            name: 'Retro', apply: (ctx, W, H) => {
                ctx.fillStyle = 'rgba(100,60,20,0.15)';
                ctx.fillRect(0, 0, W, H);
                ctx.fillStyle = 'rgba(0,0,0,0.03)';
                for (let y = 0; y < H; y += 3) {
                    ctx.fillRect(0, y, W, 1);
                }
            }
        },
        {
            name: 'Neon', apply: (ctx, W, H) => {
                ctx.fillStyle = 'rgba(192,254,56,0.03)';
                ctx.fillRect(0, 0, W, H);
                ctx.strokeStyle = 'rgba(192,254,56,0.1)';
                ctx.lineWidth = 4;
                ctx.strokeRect(0, 0, W, H);
            }
        },
    ];

    function toggle() {
        active = !active;
        showUI = true;
        filterIndex = 0;
    }
    function isActive() { return active; }

    function update(dt) {
        if (flashTimer > 0) flashTimer -= dt;
    }

    function takeScreenshot(canvas) {
        flashTimer = 300;
        try {
            canvas.toBlob(blob => {
                const a = document.createElement('a');
                a.href = URL.createObjectURL(blob);
                a.download = 'raiku_screenshot_' + Date.now() + '.png';
                a.click();
                setTimeout(() => URL.revokeObjectURL(a.href), 1000);
            });
        } catch (e) {
            console.warn('Screenshot failed:', e);
        }
    }

    function render(ctx, W, H) {
        if (!active) return;
        filters[filterIndex].apply(ctx, W, H);
        if (flashTimer > 0) {
            ctx.globalAlpha = flashTimer / 300;
            ctx.fillStyle = '#fff';
            ctx.fillRect(0, 0, W, H);
            ctx.globalAlpha = 1;
        }
        if (showUI) {
            ctx.fillStyle = 'rgba(10,10,30,0.7)';
            ctx.beginPath(); ctx.roundRect(W / 2 - 200, 10, 400, 36, 8); ctx.fill();
            ctx.strokeStyle = '#c0fe38'; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.roundRect(W / 2 - 200, 10, 400, 36, 8); ctx.stroke();

            ctx.fillStyle = '#c0fe38';
            ctx.font = '9px "Press Start 2P", monospace';
            ctx.textAlign = 'center';
            ctx.fillText('📷 PHOTO MODE', W / 2, 26);
            ctx.fillStyle = '#7f8c8d';
            ctx.font = '6px "Press Start 2P", monospace';
            ctx.fillText('[←→] Filter: ' + filters[filterIndex].name + '  [SPACE] Capture  [H] Toggle UI  [P] Exit', W / 2, 40);
        }
        ctx.globalAlpha = 0.3;
        ctx.fillStyle = '#c0fe38';
        ctx.font = '6px "Press Start 2P", monospace';
        ctx.textAlign = 'right';
        ctx.fillText('📷 RAIKU WORLD', W - 10, H - 10);
        ctx.globalAlpha = 1;
    }

    function initInput() {
        window.addEventListener('keydown', e => {
            if ((e.key === 'p' || e.key === 'P') && !Dialogue.isOpen() && !Journal.getOpen()
                && !WorldMap.getOpen() && !Quiz.isActive()) {
                toggle();
                return;
            }
            if (!active) return;
            if (e.key === 'ArrowLeft') filterIndex = (filterIndex - 1 + filters.length) % filters.length;
            if (e.key === 'ArrowRight') filterIndex = (filterIndex + 1) % filters.length;
            if (e.key === ' ') {
                const canvas = document.getElementById('gameCanvas');
                takeScreenshot(canvas);
                e.preventDefault();
            }
            if (e.key === 'h' || e.key === 'H') showUI = !showUI;
        });
    }

    return { toggle, isActive, update, render, initInput };
})();

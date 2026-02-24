const Ending = (() => {
    let active = false;
    let timer = 0;
    let phase = 0; // 0=panorama, 1=text, 2=credits
    let particles = [];

    const storyLines = [
        "You've journeyed through four worlds...",
        "Explored the Enchanted Forest, walked the streets of Raiku City...",
        "Sailed the Crystal Lake, sang at the Neon Lounge...",
        "And pierced through The Void itself.",
        "",
        "You've learned that execution doesn't have to be uncertain.",
        "That blockspace can be a market, not a lottery.",
        "That transactions can be SCHEDULED, not raced.",
        "",
        "Raiku makes Solana inevitable.",
        "",
        "Deterministic. Guaranteed. Unstoppable.",
    ];

    const credits = [
        "— RAIKU WORLD RPG —",
        "",
        "Built with ❤️ for the Raiku Community",
        "",
        "Learn more at raikuhandbook.org",
        "Follow @raikucom on X",
        "",
        "Thank you for playing!",
        "",
        "🌲🏙️🌊🎤🌀",
    ];

    function start() {
        active = true;
        timer = 0;
        phase = 0;
        particles = [];
    }

    function update(dt) {
        if (!active) return;
        timer += dt;
        if (particles.length < 60 && Math.random() > 0.7) {
            particles.push({
                x: Math.random() * 1200,
                y: -10,
                vx: -0.3 + Math.random() * 0.6,
                vy: 0.3 + Math.random() * 0.5,
                size: 2 + Math.random() * 3,
                alpha: 0.3 + Math.random() * 0.5,
                color: ['#c0fe38', '#f1c40f', '#3498db', '#e91e63'][Math.floor(Math.random() * 4)],
            });
        }
        for (let i = particles.length - 1; i >= 0; i--) {
            particles[i].y += particles[i].vy;
            particles[i].x += particles[i].vx;
            if (particles[i].y > 800) particles.splice(i, 1);
        }

        if (phase === 0 && timer > 3000) { phase = 1; timer = 0; }
        if (phase === 1 && timer > storyLines.length * 2500 + 2000) { phase = 2; timer = 0; }
    }

    function render(ctx, W, H) {
        if (!active) return;

        ctx.fillStyle = '#0a0a1e';
        ctx.fillRect(0, 0, W, H);
        for (const p of particles) {
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = p.color;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;

        if (phase === 0) {
            const fadeIn = Math.min(1, timer / 1500);
            ctx.globalAlpha = fadeIn;
            ctx.fillStyle = '#1a1a2e';
            ctx.beginPath();
            ctx.moveTo(0, H * 0.7);
            ctx.quadraticCurveTo(W * 0.3, H * 0.5, W * 0.5, H * 0.55);
            ctx.quadraticCurveTo(W * 0.7, H * 0.5, W, H * 0.7);
            ctx.lineTo(W, H); ctx.lineTo(0, H);
            ctx.fill();
            for (let i = 0; i < 50; i++) {
                const sx = ((i * 137 + 89) % 100) / 100 * W;
                const sy = ((i * 73 + 41) % 50) / 100 * H;
                const bright = 0.3 + Math.sin(timer / 500 + i) * 0.3;
                ctx.globalAlpha = bright * fadeIn;
                ctx.fillStyle = '#fff';
                ctx.fillRect(sx, sy, 2, 2);
            }
            ctx.globalAlpha = fadeIn;
            ctx.fillStyle = '#0a0a1e';
            ctx.fillRect(W * 0.48, H * 0.45, 12, 24);
            ctx.fillRect(W * 0.47, H * 0.42, 14, 8);
            const icons = ['🌲', '🏙️', '🌊', '🎤'];
            const colors = ['#45a049', '#5d6d7e', '#2980b9', '#e91e63'];
            icons.forEach((icon, i) => {
                const wx = W * 0.2 + i * W * 0.2;
                const wy = H * 0.25 + Math.sin(timer / 1000 + i) * 10;
                ctx.globalAlpha = 0.6 * fadeIn;
                ctx.fillStyle = colors[i];
                ctx.beginPath();
                ctx.arc(wx, wy, 20, 0, Math.PI * 2);
                ctx.fill();
                ctx.globalAlpha = fadeIn;
                ctx.font = '16px serif';
                ctx.textAlign = 'center';
                ctx.fillText(icon, wx, wy + 6);
            });

            ctx.globalAlpha = 1;
        }

        if (phase === 1) {
            const lineTime = 2500;
            const currentLine = Math.floor(timer / lineTime);

            ctx.textAlign = 'center';
            for (let i = 0; i <= Math.min(currentLine, storyLines.length - 1); i++) {
                const lineDelay = timer - i * lineTime;
                const alpha = Math.min(1, lineDelay / 800);
                const fadeOut = i < currentLine - 3 ? Math.max(0, 1 - (currentLine - i - 3) * 0.3) : 1;

                ctx.globalAlpha = alpha * fadeOut;
                ctx.fillStyle = storyLines[i] === '' ? 'transparent' :
                    (storyLines[i].includes('Raiku') ? '#c0fe38' : '#ecf0f1');
                ctx.font = '10px "Press Start 2P", monospace';
                ctx.fillText(storyLines[i], W / 2, H / 2 - 60 + (i - Math.max(0, currentLine - 4)) * 28);
            }
            ctx.globalAlpha = 1;
        }

        if (phase === 2) {
            const scrollOffset = timer * 0.04;

            ctx.fillStyle = '#c0fe38';
            ctx.font = '12px "Press Start 2P", monospace';
            ctx.textAlign = 'center';

            credits.forEach((line, i) => {
                const y = H - scrollOffset + i * 40;
                if (y > -20 && y < H + 20) {
                    ctx.globalAlpha = Math.min(1, Math.max(0, 1 - Math.abs(y - H / 2) / (H / 2)));
                    ctx.fillStyle = line.startsWith('—') ? '#c0fe38' : (line.includes('❤️') || line.includes('@') ? '#f39c12' : '#ecf0f1');
                    ctx.font = line.startsWith('—') ? '14px "Press Start 2P", monospace' : '9px "Press Start 2P", monospace';
                    ctx.fillText(line, W / 2, y);
                }
            });
            ctx.globalAlpha = 1;
            if (timer > 3000) {
                ctx.fillStyle = '#5d6d7e';
                ctx.font = '7px "Press Start 2P", monospace';
                ctx.globalAlpha = 0.5 + Math.sin(timer / 500) * 0.3;
                ctx.fillText('[ESC] Return to game', W / 2, H - 20);
                ctx.globalAlpha = 1;
            }
        }
    }

    function close() { active = false; }
    function isActive() { return active; }

    function initInput() {
        window.addEventListener('keydown', e => {
            if (active && e.key === 'Escape') close();
        });
    }

    return { start, update, render, close, isActive, initInput };
})();

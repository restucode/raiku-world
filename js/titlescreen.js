const TitleScreen = (() => {
    let active = true;
    let timer = 0;
    let readyToProceed = false; // Only advance on user input
    let particles = [];
    let stars = [];
    let logoImg = null;
    logoImg = new Image();
    logoImg.src = 'img/logo.png';
    for (let i = 0; i < 60; i++) {
        stars.push({
            x: Math.random(),
            y: Math.random(),
            size: 0.5 + Math.random() * 1.5,
            twinkleSpeed: 0.0008 + Math.random() * 0.002,
            twinkleOffset: Math.random() * Math.PI * 2,
        });
    }

    function update(dt) {
        if (!active) return;
        timer += dt;
        if (particles.length < 20 && Math.random() > 0.94) {
            particles.push({
                x: Math.random(),
                y: 1.05,
                vy: -0.00015 - Math.random() * 0.0002,
                size: 1 + Math.random() * 2,
                alpha: 0.15 + Math.random() * 0.25,
            });
        }

        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.y += p.vy * dt;
            p.alpha -= 0.0002 * dt;
            if (p.alpha <= 0 || p.y < -0.05) particles.splice(i, 1);
        }
        if (readyToProceed) {
            active = false;
        }
    }

    function render(ctx, W, H) {
        if (!active) return;
        ctx.fillStyle = '#0a0a1e';
        ctx.fillRect(0, 0, W, H);
        for (const star of stars) {
            const twinkle = 0.2 + 0.5 * Math.abs(Math.sin(timer * star.twinkleSpeed + star.twinkleOffset));
            ctx.globalAlpha = twinkle * Math.min(1, timer / 1500);
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(star.x * W, star.y * H, star.size, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;
        for (const p of particles) {
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = '#c0fe38';
            ctx.beginPath();
            ctx.arc(p.x * W, p.y * H, p.size, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;
        const logoFade = Math.min(1, timer / 1200);
        ctx.globalAlpha = logoFade;

        if (logoImg && logoImg.complete && logoImg.naturalWidth > 0) {
            const logoH = 90;
            const logoW = logoImg.naturalWidth * (logoH / logoImg.naturalHeight);
            ctx.drawImage(logoImg, W / 2 - logoW / 2, H * 0.28 - logoH / 2, logoW, logoH);
        }
        ctx.fillStyle = '#c0fe38';
        ctx.font = '24px "Press Start 2P", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('RAIKU WORLD', W / 2, H * 0.46);
        ctx.strokeStyle = 'rgba(192,254,56,0.25)';
        ctx.lineWidth = 1;
        const lineW = 200;
        ctx.beginPath();
        ctx.moveTo(W / 2 - lineW / 2, H * 0.49);
        ctx.lineTo(W / 2 + lineW / 2, H * 0.49);
        ctx.stroke();

        ctx.globalAlpha = 1;
        if (timer > 1000) {
            const subFade = Math.min(1, (timer - 1000) / 800);
            ctx.globalAlpha = subFade * 0.6;
            ctx.fillStyle = '#bdc3c7';
            ctx.font = '8px "Press Start 2P", monospace';
            ctx.fillText('Explore the World of Blockchain', W / 2, H * 0.55);
            ctx.globalAlpha = 1;
        }
        if (timer > 2000) {
            const promptFade = Math.min(1, (timer - 2000) / 600);
            const pulse = 0.5 + Math.sin(timer / 600) * 0.3;
            ctx.globalAlpha = promptFade * pulse;
            ctx.fillStyle = '#c0fe38';
            ctx.font = '8px "Press Start 2P", monospace';
            ctx.fillText('Press any key to continue', W / 2, H * 0.72);
            ctx.globalAlpha = 1;
        }
        if (timer > 1500) {
            ctx.globalAlpha = 0.25;
            ctx.fillStyle = '#5d6d7e';
            ctx.font = '6px "Press Start 2P", monospace';
            ctx.fillText('Built for the Raiku Community', W / 2, H * 0.94);
            ctx.globalAlpha = 1;
        }
    }

    function skip() {
        if (timer > 1500) readyToProceed = true;
    }

    function isActive() { return active; }

    function initInput() {
        window.addEventListener('keydown', () => { skip(); });
        window.addEventListener('click', () => { skip(); });
    }

    return { update, render, skip, isActive, initInput };
})();

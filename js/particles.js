const Particles = (() => {
    const MAX_PARTICLES = 80;
    const MAX_FOOTSTEPS = 30;
    let particles = [];
    let footsteps = [];
    let lastFootX = 0, lastFootY = 0;
    const configs = {
        forest: {
            color: () => ['#45a049', '#8bc34a', '#f1c40f', '#d35400'][Math.floor(Math.random() * 4)],
            size: () => 2 + Math.random() * 3,
            speedX: () => 0.3 + Math.random() * 0.5,
            speedY: () => 0.4 + Math.random() * 0.6,
            life: () => 3000 + Math.random() * 4000,
            shape: 'leaf',
            spawnRate: 0.03,
        },
        city: {
            color: () => 'rgba(180,200,220,0.5)',
            size: () => 1 + Math.random() * 1.5,
            speedX: () => -0.1 + Math.random() * 0.2,
            speedY: () => 2 + Math.random() * 3,
            life: () => 1500 + Math.random() * 2000,
            shape: 'line',
            spawnRate: 0.08,
        },
        lake: {
            color: () => ['rgba(52,152,219,0.4)', 'rgba(41,128,185,0.4)', 'rgba(255,255,255,0.3)'][Math.floor(Math.random() * 3)],
            size: () => 2 + Math.random() * 4,
            speedX: () => -0.1 + Math.random() * 0.2,
            speedY: () => -0.3 - Math.random() * 0.3,
            life: () => 3000 + Math.random() * 3000,
            shape: 'circle',
            spawnRate: 0.025,
        },
        karaoke: {
            color: () => ['#c0fe38', '#e91e63', '#00bcd4', '#ff9800', '#9c27b0', '#f1c40f'][Math.floor(Math.random() * 6)],
            size: () => 2 + Math.random() * 4,
            speedX: () => -1 + Math.random() * 2,
            speedY: () => -0.5 + Math.random() * 1,
            life: () => 2000 + Math.random() * 3000,
            shape: 'square',
            spawnRate: 0.04,
        },
    };

    function spawnParticle(canvasW, canvasH) {
        const worldId = Worlds.getCurrentId();
        const cfg = configs[worldId];
        if (!cfg || Math.random() > cfg.spawnRate) return;
        if (particles.length >= MAX_PARTICLES) return;

        particles.push({
            x: Math.random() * canvasW,
            y: worldId === 'lake' ? canvasH - 20 : -10,
            vx: cfg.speedX(),
            vy: cfg.speedY(),
            size: cfg.size(),
            color: cfg.color(),
            life: cfg.life(),
            maxLife: 0,
            shape: cfg.shape,
            rot: Math.random() * Math.PI * 2,
            rotSpeed: -0.02 + Math.random() * 0.04,
        });
        particles[particles.length - 1].maxLife = particles[particles.length - 1].life;
    }

    function addFootstep(px, py, worldId) {
        const dist = Math.hypot(px - lastFootX, py - lastFootY);
        if (dist < 18) return;
        if (footsteps.length >= MAX_FOOTSTEPS) footsteps.shift();

        let color = 'rgba(139,119,101,0.3)';
        if (worldId === 'city') color = 'rgba(100,100,100,0.25)';
        else if (worldId === 'lake') color = 'rgba(52,152,219,0.2)';
        else if (worldId === 'karaoke') color = 'rgba(192,254,56,0.15)';

        footsteps.push({ x: px, y: py, alpha: 0.6, color });
        lastFootX = px; lastFootY = py;
    }

    function update(dt, canvasW, canvasH) {
        spawnParticle(canvasW, canvasH);
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.x += p.vx * (dt / 16);
            p.y += p.vy * (dt / 16);
            p.rot += p.rotSpeed;
            p.life -= dt;
            if (p.life <= 0 || p.y > canvasH + 20 || p.y < -30 || p.x < -20 || p.x > canvasW + 20) {
                particles.splice(i, 1);
            }
        }
        for (let i = footsteps.length - 1; i >= 0; i--) {
            footsteps[i].alpha -= dt * 0.0003;
            if (footsteps[i].alpha <= 0) footsteps.splice(i, 1);
        }
        if (Player.isMoving()) {
            addFootstep(Player.getCenterX(), Player.getY() + Player.H, Worlds.getCurrentId());
        }
    }

    function renderFootsteps(ctx, camX, camY) {
        for (const f of footsteps) {
            ctx.globalAlpha = f.alpha;
            ctx.fillStyle = f.color;
            ctx.beginPath();
            ctx.ellipse(f.x - camX, f.y - camY, 3, 2, 0, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;
    }

    function renderParticles(ctx) {
        for (const p of particles) {
            const alpha = Math.min(1, p.life / (p.maxLife * 0.3));
            ctx.globalAlpha = Math.min(alpha, 0.8);
            ctx.fillStyle = p.color;

            switch (p.shape) {
                case 'leaf':
                    ctx.save();
                    ctx.translate(p.x, p.y);
                    ctx.rotate(p.rot);
                    ctx.beginPath();
                    ctx.ellipse(0, 0, p.size, p.size * 0.4, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();
                    break;
                case 'line':
                    ctx.fillRect(p.x, p.y, 1, p.size * 3);
                    break;
                case 'circle':
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                    ctx.fill();
                    break;
                case 'square':
                    ctx.save();
                    ctx.translate(p.x, p.y);
                    ctx.rotate(p.rot);
                    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
                    ctx.restore();
                    break;
            }
        }
        ctx.globalAlpha = 1;
    }

    function clear() {
        particles = [];
        footsteps = [];
    }

    return { update, renderFootsteps, renderParticles, clear };
})();

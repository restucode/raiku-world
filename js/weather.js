const Weather = (() => {
    let particles = [];
    let currentType = 'clear';
    let intensity = 0;
    let changeTimer = 0;
    const CHANGE_INTERVAL = 30000; // Change weather every 30s

    const worldWeather = {
        forest: ['clear', 'fog', 'rain', 'clear', 'fog'],
        city: ['clear', 'clear', 'rain', 'clear'],
        lake: ['rain', 'clear', 'rain', 'fog', 'clear'],
        karaoke: ['confetti', 'clear', 'confetti', 'clear'],
        void: ['storm', 'storm', 'storm'],
    };

    function setWorld(worldId) {
        const options = worldWeather[worldId] || ['clear'];
        currentType = options[Math.floor(Math.random() * options.length)];
        particles = [];
        intensity = 0;
    }

    function update(dt, W, H) {
        changeTimer += dt;
        if (changeTimer > CHANGE_INTERVAL) {
            changeTimer = 0;
            const wId = Worlds.getCurrentId();
            const options = worldWeather[wId] || ['clear'];
            currentType = options[Math.floor(Math.random() * options.length)];
        }
        const targetIntensity = currentType === 'clear' ? 0 : 1;
        intensity += (targetIntensity - intensity) * 0.01;

        if (currentType === 'clear') {
            particles = particles.filter(p => p.alpha > 0.01);
            particles.forEach(p => p.alpha *= 0.95);
            return;
        }
        const spawnRate = currentType === 'storm' ? 8 : (currentType === 'confetti' ? 3 : 4);
        for (let i = 0; i < spawnRate && particles.length < 300; i++) {
            particles.push(createParticle(W, H));
        }
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.x += p.vx * (dt / 16);
            p.y += p.vy * (dt / 16);
            p.life -= dt;

            if (currentType === 'confetti') {
                p.rotation += p.rotSpeed * dt;
            }

            if (p.life <= 0 || p.y > H + 10 || p.x < -10 || p.x > W + 10) {
                particles.splice(i, 1);
            }
        }
    }

    function createParticle(W, H) {
        switch (currentType) {
            case 'rain':
                return {
                    x: Math.random() * W, y: -10,
                    vx: -0.5 + Math.random() * 0.3, vy: 4 + Math.random() * 3,
                    size: 1 + Math.random(), life: 4000,
                    color: 'rgba(100,150,255,0.4)', alpha: 1,
                };
            case 'storm':
                return {
                    x: Math.random() * W, y: -10,
                    vx: -2 + Math.random() * 0.5, vy: 6 + Math.random() * 4,
                    size: 1.5 + Math.random(), life: 3000,
                    color: 'rgba(150,180,255,0.6)', alpha: 1,
                };
            case 'fog':
                return {
                    x: -20 + Math.random() * (W + 40), y: Math.random() * H,
                    vx: 0.2 + Math.random() * 0.3, vy: -0.05 + Math.random() * 0.1,
                    size: 30 + Math.random() * 60, life: 8000,
                    color: null, alpha: 0.02 + Math.random() * 0.03,
                };
            case 'confetti':
                const colors = ['#c0fe38', '#f1c40f', '#e74c3c', '#3498db', '#e91e63', '#ff9800'];
                return {
                    x: Math.random() * W, y: -10,
                    vx: -1 + Math.random() * 2, vy: 1 + Math.random() * 2,
                    size: 3 + Math.random() * 4, life: 6000,
                    color: colors[Math.floor(Math.random() * colors.length)], alpha: 1,
                    rotation: Math.random() * Math.PI * 2,
                    rotSpeed: 0.002 + Math.random() * 0.004,
                };
            default:
                return { x: 0, y: 0, vx: 0, vy: 0, size: 0, life: 0, color: '#fff', alpha: 0 };
        }
    }

    function render(ctx, W, H) {
        if (currentType === 'clear' && particles.length === 0) return;

        for (const p of particles) {
            ctx.globalAlpha = p.alpha * intensity;

            if (currentType === 'fog') {
                const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
                grad.addColorStop(0, 'rgba(200,210,220,0.06)');
                grad.addColorStop(1, 'rgba(200,210,220,0)');
                ctx.fillStyle = grad;
                ctx.fillRect(p.x - p.size, p.y - p.size, p.size * 2, p.size * 2);
            } else if (currentType === 'rain' || currentType === 'storm') {
                ctx.strokeStyle = p.color;
                ctx.lineWidth = p.size * 0.5;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(p.x + p.vx * 3, p.y + p.vy * 3);
                ctx.stroke();
            } else if (currentType === 'confetti') {
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rotation);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
                ctx.restore();
            }
        }
        ctx.globalAlpha = 1;
        if (currentType === 'storm' && Math.random() < 0.002) {
            ctx.fillStyle = 'rgba(255,255,255,0.1)';
            ctx.fillRect(0, 0, W, H);
        }
    }

    function getType() { return currentType; }

    return { setWorld, update, render, getType };
})();

const SpriteGen = (() => {
    const TILE = 32;
    const cache = {};

    function createCanvas(w, h) {
        const c = document.createElement('canvas');
        c.width = w; c.height = h;
        return c;
    }

    function px(ctx, x, y, color) {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, 1, 1);
    }

    function mulberry32(a) {
        return function () {
            a |= 0; a = a + 0x6D2B79F5 | 0;
            let t = Math.imul(a ^ a >>> 15, 1 | a);
            t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
            return ((t ^ t >>> 14) >>> 0) / 4294967296;
        };
    }

    function grassTile(variant = 0) {
        const key = 'grass_' + variant;
        if (cache[key]) return cache[key];
        const c = createCanvas(TILE, TILE);
        const ctx = c.getContext('2d');
        const greens = ['#3a8c3f', '#45a049', '#4db352', '#55bf5a'];
        ctx.fillStyle = greens[variant % greens.length];
        ctx.fillRect(0, 0, TILE, TILE);
        const rng = mulberry32(variant * 137);
        for (let i = 0; i < 20; i++) {
            px(ctx, Math.floor(rng() * TILE), Math.floor(rng() * TILE), greens[Math.floor(rng() * greens.length)]);
        }
        cache[key] = c; return c;
    }

    function pathTile(variant = 0) {
        const key = 'path_' + variant;
        if (cache[key]) return cache[key];
        const c = createCanvas(TILE, TILE);
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#c9a96e';
        ctx.fillRect(0, 0, TILE, TILE);
        const rng = mulberry32(variant * 97 + 50);
        for (let i = 0; i < 12; i++) px(ctx, Math.floor(rng() * TILE), Math.floor(rng() * TILE), '#b8955c');
        cache[key] = c; return c;
    }

    function waterTile(frame = 0) {
        const key = 'water_' + frame;
        if (cache[key]) return cache[key];
        const c = createCanvas(TILE, TILE);
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#2980b9';
        ctx.fillRect(0, 0, TILE, TILE);
        ctx.fillStyle = '#3498db';
        for (let y = 0; y < TILE; y += 4) {
            const off = (frame * 3 + y) % 8;
            ctx.fillRect(off, y, 12, 2);
            ctx.fillRect(off + 16, y, 10, 2);
        }
        cache[key] = c; return c;
    }

    function deepWaterTile(frame = 0) {
        const key = 'deepwater_' + frame;
        if (cache[key]) return cache[key];
        const c = createCanvas(TILE, TILE);
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#1a5276';
        ctx.fillRect(0, 0, TILE, TILE);
        ctx.fillStyle = '#21618c';
        for (let y = 0; y < TILE; y += 6) {
            const off = (frame * 4 + y) % 10;
            ctx.fillRect(off, y, 14, 2);
        }
        cache[key] = c; return c;
    }

    function flowerTile(variant = 0) {
        const key = 'flower_' + variant;
        if (cache[key]) return cache[key];
        const c = createCanvas(TILE, TILE);
        const ctx = c.getContext('2d');
        ctx.drawImage(grassTile(variant), 0, 0);
        const colors = ['#e74c3c', '#f39c12', '#e91e63', '#9b59b6', '#f1c40f'];
        const rng = mulberry32(variant * 53 + 7);
        for (let i = 0; i < 3; i++) {
            const fx = 4 + Math.floor(rng() * 22), fy = 4 + Math.floor(rng() * 22);
            ctx.fillStyle = colors[Math.floor(rng() * colors.length)];
            ctx.fillRect(fx, fy, 3, 3);
            ctx.fillStyle = '#f1c40f';
            ctx.fillRect(fx + 1, fy + 1, 1, 1);
        }
        cache[key] = c; return c;
    }

    function treeTile() {
        const key = 'tree';
        if (cache[key]) return cache[key];
        const c = createCanvas(TILE, TILE * 2);
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#6d4c2a'; ctx.fillRect(12, 32, 8, 24);
        ctx.fillStyle = '#5a3d1f'; ctx.fillRect(14, 34, 2, 20);
        ctx.fillStyle = '#1a6b1a'; ctx.fillRect(2, 20, 28, 16);
        ctx.fillStyle = '#228b22'; ctx.fillRect(4, 10, 24, 16);
        ctx.fillStyle = '#2d9e2d'; ctx.fillRect(6, 2, 20, 14);
        ctx.fillStyle = '#1f7a1f'; ctx.fillRect(8, 4, 6, 6);
        ctx.fillStyle = '#2d9e2d'; ctx.fillRect(10, 0, 12, 6);
        cache[key] = c; return c;
    }

    function denseTreeTile() {
        const key = 'densetree';
        if (cache[key]) return cache[key];
        const c = createCanvas(TILE, TILE);
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#145214'; ctx.fillRect(0, 0, TILE, TILE);
        ctx.fillStyle = '#1a6b1a'; ctx.fillRect(2, 2, 12, 12); ctx.fillRect(16, 6, 14, 14);
        ctx.fillStyle = '#228b22'; ctx.fillRect(4, 4, 8, 8); ctx.fillRect(18, 18, 10, 10);
        ctx.fillStyle = '#0d3d0d'; ctx.fillRect(0, 28, 32, 4);
        cache[key] = c; return c;
    }

    function bushTile(variant = 0) {
        const key = 'bush_' + variant;
        if (cache[key]) return cache[key];
        const c = createCanvas(TILE, TILE);
        const ctx = c.getContext('2d');
        ctx.drawImage(grassTile(variant), 0, 0);
        ctx.fillStyle = '#1a6b1a'; ctx.fillRect(4, 12, 24, 16);
        ctx.fillStyle = '#228b22'; ctx.fillRect(6, 10, 20, 14);
        ctx.fillStyle = '#2d9e2d'; ctx.fillRect(8, 12, 8, 6);
        cache[key] = c; return c;
    }

    function stoneTile() {
        const key = 'stone';
        if (cache[key]) return cache[key];
        const c = createCanvas(TILE, TILE);
        const ctx = c.getContext('2d');
        ctx.drawImage(grassTile(0), 0, 0);
        ctx.fillStyle = '#7f8c8d'; ctx.fillRect(6, 10, 20, 16);
        ctx.fillStyle = '#95a5a6'; ctx.fillRect(8, 8, 16, 12);
        ctx.fillStyle = '#bdc3c7'; ctx.fillRect(10, 10, 6, 4);
        cache[key] = c; return c;
    }
    function cityFloorTile(variant = 0) {
        const key = 'cityfloor_' + variant;
        if (cache[key]) return cache[key];
        const c = createCanvas(TILE, TILE);
        const ctx = c.getContext('2d');
        const colors = ['#5d6d7e', '#626d7a', '#586775', '#5b6b7b'];
        ctx.fillStyle = colors[variant % colors.length];
        ctx.fillRect(0, 0, TILE, TILE);
        ctx.strokeStyle = '#4a5a6a'; ctx.lineWidth = 1;
        ctx.strokeRect(0.5, 0.5, TILE - 1, TILE - 1);
        cache[key] = c; return c;
    }

    function buildingTile(variant = 0) {
        const key = 'building_' + variant;
        if (cache[key]) return cache[key];
        const c = createCanvas(TILE, TILE);
        const ctx = c.getContext('2d');
        const colors = ['#2c3e50', '#34495e', '#2e4053', '#283747'];
        ctx.fillStyle = colors[variant % colors.length];
        ctx.fillRect(0, 0, TILE, TILE);
        ctx.fillStyle = '#f39c12'; ctx.fillRect(8, 8, 6, 6); ctx.fillRect(18, 8, 6, 6);
        ctx.fillStyle = '#c0fe38'; ctx.fillRect(8, 20, 6, 6);
        ctx.strokeStyle = '#1a252f'; ctx.lineWidth = 1; ctx.strokeRect(0, 0, TILE, TILE);
        cache[key] = c; return c;
    }

    function roadTile(variant = 0) {
        const key = 'road_' + variant;
        if (cache[key]) return cache[key];
        const c = createCanvas(TILE, TILE);
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#4a4a4a'; ctx.fillRect(0, 0, TILE, TILE);
        if (variant % 2 === 0) {
            ctx.fillStyle = '#c0fe38'; ctx.fillRect(14, 4, 4, 8); ctx.fillRect(14, 20, 4, 8);
        }
        cache[key] = c; return c;
    }

    function lampTile() {
        const key = 'lamp';
        if (cache[key]) return cache[key];
        const c = createCanvas(TILE, TILE);
        const ctx = c.getContext('2d');
        ctx.drawImage(cityFloorTile(0), 0, 0);
        ctx.fillStyle = '#5d4e37'; ctx.fillRect(14, 8, 4, 22);
        ctx.fillStyle = '#f1c40f'; ctx.fillRect(10, 4, 12, 6);
        ctx.fillStyle = '#fff3cd'; ctx.fillRect(12, 2, 8, 4);
        cache[key] = c; return c;
    }
    function sandTile(variant = 0) {
        const key = 'sand_' + variant;
        if (cache[key]) return cache[key];
        const c = createCanvas(TILE, TILE);
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#f0e0a0';
        ctx.fillRect(0, 0, TILE, TILE);
        const rng = mulberry32(variant * 77 + 3);
        for (let i = 0; i < 15; i++) px(ctx, Math.floor(rng() * TILE), Math.floor(rng() * TILE), '#ddd090');
        cache[key] = c; return c;
    }

    function reedseTile(variant = 0) {
        const key = 'reeds_' + variant;
        if (cache[key]) return cache[key];
        const c = createCanvas(TILE, TILE);
        const ctx = c.getContext('2d');
        ctx.drawImage(sandTile(variant), 0, 0);
        ctx.fillStyle = '#689f38';
        ctx.fillRect(6, 2, 3, 28); ctx.fillRect(16, 4, 3, 26); ctx.fillRect(24, 6, 3, 24);
        ctx.fillStyle = '#8bc34a';
        ctx.fillRect(7, 0, 2, 6); ctx.fillRect(17, 2, 2, 6); ctx.fillRect(25, 4, 2, 6);
        cache[key] = c; return c;
    }
    function karaFloorTile(variant = 0) {
        const key = 'karafloor_' + variant;
        if (cache[key]) return cache[key];
        const c = createCanvas(TILE, TILE);
        const ctx = c.getContext('2d');
        const base = variant % 2 === 0 ? '#1a1a2e' : '#22223a';
        ctx.fillStyle = base; ctx.fillRect(0, 0, TILE, TILE);
        const rng = mulberry32(variant * 31);
        const dColors = ['#c0fe38', '#e91e63', '#00bcd4', '#ff9800', '#9c27b0'];
        if (rng() > 0.7) {
            ctx.fillStyle = dColors[Math.floor(rng() * dColors.length)];
            ctx.globalAlpha = 0.15;
            ctx.fillRect(4, 4, 24, 24);
            ctx.globalAlpha = 1;
        }
        ctx.strokeStyle = '#2a2a4a'; ctx.lineWidth = 0.5; ctx.strokeRect(0, 0, TILE, TILE);
        cache[key] = c; return c;
    }

    function stageTile() {
        const key = 'stage';
        if (cache[key]) return cache[key];
        const c = createCanvas(TILE, TILE);
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#5d1049'; ctx.fillRect(0, 0, TILE, TILE);
        ctx.fillStyle = '#8e1d6e'; ctx.fillRect(2, 2, 28, 28);
        ctx.fillStyle = '#c0fe38'; ctx.globalAlpha = 0.3;
        ctx.fillRect(0, 0, TILE, 4); ctx.fillRect(0, 28, TILE, 4);
        ctx.globalAlpha = 1;
        cache[key] = c; return c;
    }

    function wallTile(variant = 0) {
        const key = 'wall_' + variant;
        if (cache[key]) return cache[key];
        const c = createCanvas(TILE, TILE);
        const ctx = c.getContext('2d');
        ctx.fillStyle = variant === 1 ? '#1a0a2e' : '#0d0d1a';
        ctx.fillRect(0, 0, TILE, TILE);
        ctx.strokeStyle = '#2a1a3e'; ctx.lineWidth = 1; ctx.strokeRect(1, 1, 30, 30);
        cache[key] = c; return c;
    }
    function portalTile(frame = 0) {
        const key = 'portal_' + frame;
        if (cache[key]) return cache[key];
        const c = createCanvas(TILE, TILE);
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#0a0a1e'; ctx.fillRect(0, 0, TILE, TILE);
        const cx2 = TILE / 2, cy = TILE / 2;
        for (let r = 14; r > 2; r -= 2) {
            const hue = (frame * 30 + r * 20) % 360;
            ctx.fillStyle = `hsl(${hue}, 80%, 55%)`;
            ctx.beginPath();
            ctx.arc(cx2, cy, r, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#c0fe38';
        ctx.beginPath(); ctx.arc(cx2, cy, 4, 0, Math.PI * 2); ctx.fill();
        cache[key] = c; return c;
    }

    const defaultChars = [
        { id: 'knight', name: 'Knight', body: '#2c3e50', cape: '#c0392b', hair: '#8b4513', skin: '#f5cfa0' },
        { id: 'mage', name: 'Mage', body: '#6c3483', cape: '#2980b9', hair: '#f1c40f', skin: '#f5cfa0' },
        { id: 'ranger', name: 'Ranger', body: '#1e8449', cape: '#27ae60', hair: '#d35400', skin: '#dbb89a' },
        { id: 'rogue', name: 'Rogue', body: '#1c2833', cape: '#7f8c8d', hair: '#2c3e50', skin: '#f5cfa0' },
        { id: 'paladin', name: 'Paladin', body: '#d4ac0d', cape: '#f1c40f', hair: '#ecf0f1', skin: '#e0b88a' },
        { id: 'ninja', name: 'Ninja', body: '#17202a', cape: '#c0fe38', hair: '#17202a', skin: '#f5cfa0' },
        { id: 'cleric', name: 'Cleric', body: '#ecf0f1', cape: '#f39c12', hair: '#6c3483', skin: '#dbb89a' },
        { id: 'pirate', name: 'Pirate', body: '#6e2c00', cape: '#c0392b', hair: '#2c3e50', skin: '#cd8c52' },
    ];

    function playerSprite(dir, frame, charStyle) {
        const s = charStyle || defaultChars[0];
        const key = `player_${s.id}_${dir}_${frame}`;
        if (cache[key]) return cache[key];
        const c = createCanvas(24, 32);
        const ctx = c.getContext('2d');
        const bounce = frame % 2 === 0 ? 0 : -1;
        ctx.fillStyle = s.body;
        ctx.fillRect(6, 14 + bounce, 12, 12);
        ctx.fillStyle = shadeColor(s.body, 15);
        ctx.fillRect(8, 16 + bounce, 8, 4);
        ctx.fillStyle = s.skin;
        ctx.fillRect(7, 4 + bounce, 10, 10);
        ctx.fillStyle = s.hair;
        ctx.fillRect(6, 2 + bounce, 12, 5);
        if (s.faceCanvas && dir === 'down') {
            ctx.drawImage(s.faceCanvas, 8, 5 + bounce, 8, 8);
        } else {
            ctx.fillStyle = '#2c3e50';
            if (dir === 'down') { ctx.fillRect(9, 8 + bounce, 2, 2); ctx.fillRect(13, 8 + bounce, 2, 2); }
            else if (dir === 'up') { ctx.fillStyle = s.hair; ctx.fillRect(7, 4 + bounce, 10, 8); }
            else if (dir === 'left') { ctx.fillRect(8, 8 + bounce, 2, 2); }
            else { ctx.fillRect(14, 8 + bounce, 2, 2); }
        }
        ctx.fillStyle = s.cape;
        ctx.fillRect(4, 16 + bounce, 3, 8);
        ctx.fillRect(17, 16 + bounce, 3, 8);
        ctx.fillStyle = shadeColor(s.body, -20);
        ctx.fillRect(7, 26 + bounce, 4, 6); ctx.fillRect(13, 26 + bounce, 4, 6);
        ctx.fillStyle = '#5d4e37';
        ctx.fillRect(7, 30 + bounce, 4, 2); ctx.fillRect(13, 30 + bounce, 4, 2);
        if (dir === 'right' || dir === 'down') {
            ctx.fillStyle = '#bdc3c7'; ctx.fillRect(20, 12 + bounce, 2, 14);
            ctx.fillStyle = '#c0fe38'; ctx.fillRect(19, 14 + bounce, 4, 2);
        }

        cache[key] = c; return c;
    }

    function shadeColor(hex, percent) {
        const num = parseInt(hex.replace('#', ''), 16);
        const r = Math.min(255, Math.max(0, (num >> 16) + percent));
        const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00FF) + percent));
        const b = Math.min(255, Math.max(0, (num & 0x0000FF) + percent));
        return '#' + (0x1000000 + r * 0x10000 + g * 0x100 + b).toString(16).slice(1);
    }

    function npcSprite(type, frame) {
        const key = `npc_${type}_${frame}`;
        if (cache[key]) return cache[key];
        const c = createCanvas(24, 32);
        const ctx = c.getContext('2d');
        const bounce = frame % 2 === 0 ? 0 : -1;

        const npcStyles = {
            sage: { robe: '#6c3483', hair: '#ecf0f1', skin: '#f5cfa0', hat: '#8e44ad' },
            guard: { robe: '#c0392b', hair: '#2c3e50', skin: '#e0b88a', hat: '#e74c3c' },
            scholar: { robe: '#2471a3', hair: '#f5b041', skin: '#f5cfa0', hat: '#1a5276' },
            engineer: { robe: '#d4ac0d', hair: '#6c3483', skin: '#dbb89a', hat: '#b7950b' },
            merchant: { robe: '#1e8449', hair: '#c0392b', skin: '#f5cfa0', hat: '#196f3d' },
            smith: { robe: '#6e2c00', hair: '#2c3e50', skin: '#cd8c52', hat: '#873600' },
            wanderer: { robe: '#1c2833', hair: '#1abc9c', skin: '#f5cfa0', hat: '#17202a' },
            trader: { robe: '#16a085', hair: '#f39c12', skin: '#f5cfa0', hat: '#1abc9c' },
            fisher: { robe: '#2e86c1', hair: '#f0e68c', skin: '#dbb89a', hat: '#3498db' },
            singer: { robe: '#e91e63', hair: '#c0fe38', skin: '#f5cfa0', hat: '#c2185b' },
            dj: { robe: '#1a1a2e', hair: '#c0fe38', skin: '#dbb89a', hat: '#c0fe38' },
            bartender: { robe: '#2c3e50', hair: '#e74c3c', skin: '#f5cfa0', hat: '#34495e' },
            captain: { robe: '#1a5276', hair: '#ecf0f1', skin: '#e0b88a', hat: '#2980b9' },
            citizen: { robe: '#7f8c8d', hair: '#2c3e50', skin: '#f5cfa0', hat: '#95a5a6' },
            mayor: { robe: '#c0fe38', hair: '#2c3e50', skin: '#f5cfa0', hat: '#8cbf1a' },
        };
        const s = npcStyles[type] || npcStyles.sage;

        ctx.fillStyle = s.hat; ctx.fillRect(5, 0 + bounce, 14, 6); ctx.fillRect(7, 0 + bounce, 10, 3);
        ctx.fillStyle = s.skin; ctx.fillRect(7, 4 + bounce, 10, 10);
        ctx.fillStyle = s.hair; ctx.fillRect(6, 3 + bounce, 3, 6); ctx.fillRect(15, 3 + bounce, 3, 6);
        ctx.fillStyle = '#2c3e50'; ctx.fillRect(9, 8 + bounce, 2, 2); ctx.fillRect(13, 8 + bounce, 2, 2);
        ctx.fillStyle = s.robe; ctx.fillRect(5, 14 + bounce, 14, 14);
        ctx.fillStyle = '#c0fe38'; ctx.fillRect(5, 20 + bounce, 14, 2); // accent belt
        ctx.fillStyle = '#5d4e37'; ctx.fillRect(7, 28 + bounce, 4, 4); ctx.fillRect(13, 28 + bounce, 4, 4);
        if (type === 'sage') { ctx.fillStyle = '#8b6914'; ctx.fillRect(2, 6 + bounce, 2, 24); ctx.fillStyle = '#c0fe38'; ctx.fillRect(1, 4 + bounce, 4, 4); }
        else if (type === 'guard') { ctx.fillStyle = '#7f8c8d'; ctx.fillRect(19, 14 + bounce, 4, 8); ctx.fillStyle = '#c0392b'; ctx.fillRect(20, 16 + bounce, 2, 4); }
        else if (type === 'scholar') { ctx.fillStyle = '#884422'; ctx.fillRect(18, 16 + bounce, 5, 6); ctx.fillStyle = '#f5f5dc'; ctx.fillRect(19, 17 + bounce, 3, 4); }
        else if (type === 'engineer') { ctx.fillStyle = '#bdc3c7'; ctx.fillRect(19, 14 + bounce, 3, 10); }
        else if (type === 'merchant') { ctx.fillStyle = '#8b6914'; ctx.fillRect(18, 18 + bounce, 5, 7); }
        else if (type === 'smith') { ctx.fillStyle = '#5d4e37'; ctx.fillRect(20, 8 + bounce, 2, 16); ctx.fillStyle = '#7f8c8d'; ctx.fillRect(18, 6 + bounce, 6, 4); }
        else if (type === 'singer') { ctx.fillStyle = '#c0fe38'; ctx.fillRect(18, 10 + bounce, 4, 12); ctx.fillRect(17, 8 + bounce, 6, 3); }
        else if (type === 'dj') { ctx.fillStyle = '#c0fe38'; ctx.fillRect(2, 6 + bounce, 6, 4); ctx.fillRect(16, 6 + bounce, 6, 4); }
        else if (type === 'fisher') { ctx.fillStyle = '#8b6914'; ctx.fillRect(20, 4 + bounce, 2, 24); ctx.fillStyle = '#95a5a6'; ctx.fillRect(20, 2 + bounce, 3, 3); }
        else if (type === 'mayor') { ctx.fillStyle = '#c0fe38'; ctx.fillRect(4, 0 + bounce, 16, 3); }

        cache[key] = c; return c;
    }
    const customNPCDefs = [
        { id: 'robin', imgSrc: 'img/1.png', name: 'Robin', body: '#2c3e50', accent: '#e74c3c' },
        { id: 'frianowzki', imgSrc: 'img/2.jpg', name: 'Frianowzki', body: '#1a5276', accent: '#3498db' },
        { id: 'mic', imgSrc: 'img/3.jpg', name: 'MIC', body: '#6c3483', accent: '#9b59b6' },
        { id: 'offmylawn', imgSrc: 'img/4.jpg', name: 'offmylawn', body: '#1e8449', accent: '#2ecc71' },
        { id: 'tulenka', imgSrc: 'img/5.jpg', name: 'tulenka', body: '#c0392b', accent: '#e74c3c' },
        { id: 'kkmoat', imgSrc: 'img/5.png', name: 'kkmoat', body: '#d4ac0d', accent: '#f1c40f' },
        { id: 'slimzy', imgSrc: 'img/6.jpg', name: 'Slimzy', body: '#17202a', accent: '#c0fe38' },
        { id: 'david', imgSrc: 'img/6.png', name: 'David', body: '#6e2c00', accent: '#f39c12' },
    ];
    const customNPCImages = {};
    const customNPCLoaded = {};

    customNPCDefs.forEach(def => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.src = def.imgSrc;
        img.onload = () => {
            customNPCImages[def.id] = img;
            customNPCLoaded[def.id] = true;
            try {
                const sampleC = document.createElement('canvas');
                sampleC.width = 8; sampleC.height = 8;
                const sctx = sampleC.getContext('2d');
                sctx.drawImage(img, 0, 0, 8, 8);
                const data = sctx.getImageData(0, 0, 8, 8).data;
                let rSum = 0, gSum = 0, bSum = 0, count = 0;
                for (let i = 0; i < data.length; i += 4) {
                    rSum += data[i]; gSum += data[i + 1]; bSum += data[i + 2]; count++;
                }
                const avgR = Math.floor(rSum / count), avgG = Math.floor(gSum / count), avgB = Math.floor(bSum / count);
                def.body = '#' + ((1 << 24) + (avgR << 16) + (avgG << 8) + avgB).toString(16).slice(1);
                def.accent = shadeColor(def.body, 30);
            } catch (e) {  }
            for (const k in cache) {
                if (k.startsWith('custom_npc_' + def.id)) delete cache[k];
            }
        };
        img.onerror = () => { customNPCLoaded[def.id] = false; };
    });

    function getCustomNPCDef(npcId) {
        return customNPCDefs.find(d => d.id === npcId);
    }

    function customNpcSprite(npcId, frame) {
        const def = getCustomNPCDef(npcId);
        if (!def) return npcSprite('sage', frame); // fallback

        const key = `custom_npc_${npcId}_${frame}`;
        if (cache[key]) return cache[key];

        const c = createCanvas(32, 40);
        const ctx = c.getContext('2d');
        const bounce = frame % 2 === 0 ? 0 : -1;
        ctx.fillStyle = def.body;
        ctx.fillRect(6, 20 + bounce, 20, 16);
        ctx.fillStyle = shadeColor(def.body, 15);
        ctx.fillRect(8, 22 + bounce, 16, 4);
        ctx.fillStyle = '#c0fe38';
        ctx.fillRect(6, 26 + bounce, 20, 2);
        ctx.fillStyle = def.body;
        ctx.fillRect(2, 22 + bounce, 5, 10);
        ctx.fillRect(25, 22 + bounce, 5, 10);
        ctx.fillStyle = def.accent;
        ctx.fillRect(10, 20 + bounce, 12, 2);
        const img = customNPCImages[npcId];
        if (img) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(16, 10 + bounce, 11, 0, Math.PI * 2);
            ctx.clip();
            const srcSize = Math.min(img.width, img.height);
            const srcX = (img.width - srcSize) / 2;
            const srcY = (img.height - srcSize) * 0.15; // bias toward top (face area)
            ctx.drawImage(img, srcX, srcY, srcSize, srcSize, 4, -2 + bounce, 24, 24);
            ctx.restore();
            ctx.strokeStyle = def.accent;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(16, 10 + bounce, 11, 0, Math.PI * 2);
            ctx.stroke();
        } else {
            ctx.fillStyle = '#f5cfa0';
            ctx.beginPath();
            ctx.arc(16, 10 + bounce, 10, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#2c3e50';
            ctx.fillRect(11, 8 + bounce, 3, 3);
            ctx.fillRect(18, 8 + bounce, 3, 3);
            ctx.fillStyle = '#c9a96e';
            ctx.fillRect(6, 0 + bounce, 20, 5);
        }
        ctx.fillStyle = shadeColor(def.body, -30);
        ctx.fillRect(9, 36 + bounce, 5, 4);
        ctx.fillRect(18, 36 + bounce, 5, 4);
        ctx.fillStyle = '#1a1a1a';
        ctx.fillRect(9, 38 + bounce, 5, 2);
        ctx.fillRect(18, 38 + bounce, 5, 2);

        cache[key] = c; return c;
    }

    function interactIcon() {
        const key = 'interact';
        if (cache[key]) return cache[key];
        const c = createCanvas(32, 20);
        const ctx = c.getContext('2d');
        ctx.fillStyle = 'rgba(0,0,0,0.7)';
        ctx.beginPath(); ctx.roundRect(0, 0, 32, 20, 4); ctx.fill();
        ctx.fillStyle = '#c0fe38';
        ctx.font = 'bold 10px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('[E]', 16, 14);
        cache[key] = c; return c;
    }

    function portalLabel() {
        const key = 'portallabel';
        if (cache[key]) return cache[key];
        const c = createCanvas(80, 20);
        const ctx = c.getContext('2d');
        ctx.fillStyle = 'rgba(0,0,0,0.7)';
        ctx.beginPath(); ctx.roundRect(0, 0, 80, 20, 4); ctx.fill();
        ctx.fillStyle = '#c0fe38';
        ctx.font = 'bold 8px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('ENTER [E]', 40, 14);
        cache[key] = c; return c;
    }
    function charPreview(charStyle) {
        const c = createCanvas(48, 64);
        const ctx2 = c.getContext('2d');
        ctx2.imageSmoothingEnabled = false;
        const sprite = playerSprite('down', 0, charStyle);
        ctx2.drawImage(sprite, 0, 0, 24, 32, 0, 0, 48, 64);
        return c;
    }

    function clearCache() {
        for (const k in cache) {
            if (k.startsWith('player_') || k.startsWith('custom_npc_')) delete cache[k];
        }
    }

    return {
        TILE, grassTile, pathTile, waterTile, deepWaterTile, flowerTile,
        treeTile, denseTreeTile, bushTile, stoneTile,
        cityFloorTile, buildingTile, roadTile, lampTile,
        sandTile, reedseTile,
        karaFloorTile, stageTile, wallTile,
        portalTile, portalLabel,
        playerSprite, npcSprite, customNpcSprite, interactIcon,
        defaultChars, charPreview, clearCache, customNPCDefs
    };
})();

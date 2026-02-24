const Worlds = (() => {
    const T = SpriteGen.TILE;

    const SOLID_TYPES = {
        forest: { 1: true, 3: true, 5: true, 6: true, 7: true },
        city: { 1: true, 3: true, 5: true, 7: true },
        lake: { 1: true, 3: true, 5: true, 7: true },
        karaoke: { 1: true, 5: true, 7: true },
        void: { 1: true, 3: true, 5: true, 7: true },
    };

    const worldDefs = {
        forest: {
            name: 'Enchanted Forest',
            cols: 30, rows: 24,
            spawnX: 14, spawnY: 10,
            map: [
                [5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5],
                [5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5],
                [5, 5, 5, 1, 1, 5, 5, 1, 0, 0, 0, 0, 1, 5, 5, 5, 5, 1, 0, 0, 0, 0, 5, 1, 1, 5, 5, 5, 5, 5],
                [5, 5, 1, 0, 0, 0, 1, 0, 0, 4, 0, 0, 0, 0, 1, 5, 1, 0, 0, 4, 0, 0, 0, 0, 1, 1, 5, 5, 5, 5],
                [5, 1, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 4, 0, 0, 1, 5, 5, 5, 5],
                [5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 5, 5],
                [5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 5],
                [5, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 5],
                [5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5],
                [5, 1, 0, 0, 0, 0, 0, 4, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 4, 0, 0, 1, 5],
                [5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5],
                [5, 1, 0, 0, 0, 7, 0, 0, 0, 0, 2, 0, 0, 3, 3, 3, 3, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5],
                [5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 3, 3, 3, 3, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 1, 5, 5],
                [5, 1, 0, 0, 0, 0, 4, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 4, 0, 0, 0, 0, 1, 5, 5],
                [5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 1, 5, 5, 5],
                [5, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 0, 0, 2, 2, 2, 0, 0, 0, 0, 0, 0, 0, 1, 5, 5, 5],
                [5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 5, 5],
                [5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 5, 5, 5],
                [5, 5, 1, 0, 0, 0, 4, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 4, 0, 0, 1, 5, 5, 5, 5],
                [5, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 5, 5, 5, 5],
                [5, 5, 5, 1, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 5, 5, 5, 5, 5],
                [5, 5, 5, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 1, 1, 5, 5, 5, 5, 5, 5],
                [5, 5, 5, 5, 5, 1, 1, 1, 1, 1, 1, 5, 5, 5, 5, 5, 5, 5, 1, 1, 1, 1, 5, 5, 5, 5, 5, 5, 5, 5],
                [5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5],
            ],
            portals: [
                { x: 11, y: 18, target: 'city', label: 'Raiku City' },
                { x: 18, y: 18, target: 'lake', label: 'Crystal Lake' },
                { x: 14, y: 19, target: 'karaoke', label: 'Neon Lounge' },
            ]
        },

        city: {
            name: 'Raiku City',
            cols: 28, rows: 22,
            spawnX: 14, spawnY: 10,
            map: [
                [5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5],
                [5, 1, 1, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 1, 1, 5],
                [5, 1, 1, 1, 1, 0, 0, 2, 2, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 2, 2, 0, 0, 1, 1, 1, 1, 5],
                [5, 1, 1, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 4, 4, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 1, 1, 5],
                [5, 1, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 1, 5],
                [5, 0, 0, 0, 0, 4, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 4, 0, 0, 0, 0, 5],
                [5, 0, 0, 0, 0, 0, 0, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 0, 0, 0, 0, 0, 0, 5],
                [5, 2, 2, 2, 2, 2, 2, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 2, 2, 2, 2, 2, 5],
                [5, 2, 2, 2, 2, 2, 2, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 2, 2, 2, 2, 2, 5],
                [5, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 5],
                [5, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 5],
                [5, 0, 0, 0, 0, 4, 0, 2, 2, 0, 0, 0, 0, 3, 3, 0, 0, 0, 0, 2, 2, 0, 4, 0, 0, 0, 0, 5],
                [5, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 3, 3, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 5],
                [5, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 5],
                [5, 2, 2, 2, 2, 2, 2, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 2, 2, 2, 2, 2, 5],
                [5, 2, 2, 2, 2, 2, 2, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 2, 2, 2, 2, 2, 5],
                [5, 0, 0, 0, 0, 0, 0, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 0, 0, 0, 0, 0, 0, 5],
                [5, 1, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 1, 5],
                [5, 1, 0, 0, 0, 8, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 8, 0, 0, 0, 1, 5],
                [5, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 5],
                [5, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 5],
                [5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5],
            ],
            portals: [
                { x: 5, y: 18, target: 'forest', label: 'Enchanted Forest' },
                { x: 22, y: 18, target: 'lake', label: 'Crystal Lake' },
                { x: 13, y: 19, target: 'karaoke', label: 'Neon Lounge' },
            ]
        },

        lake: {
            name: 'Crystal Lake',
            cols: 28, rows: 22,
            spawnX: 14, spawnY: 5,
            map: [
                [5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5],
                [5, 5, 1, 1, 1, 0, 0, 0, 0, 0, 1, 1, 5, 5, 5, 5, 1, 1, 0, 0, 0, 0, 0, 1, 1, 1, 5, 5],
                [5, 1, 0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 1, 5, 5, 1, 0, 0, 0, 0, 4, 0, 0, 0, 0, 1, 5, 5],
                [5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5],
                [5, 0, 0, 4, 0, 0, 0, 0, 0, 6, 0, 0, 0, 0, 0, 0, 0, 0, 6, 0, 0, 0, 0, 4, 0, 0, 1, 5],
                [5, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 0, 0, 0, 0, 0, 0, 2, 2, 2, 0, 0, 0, 0, 0, 0, 0, 5],
                [5, 1, 0, 0, 0, 0, 0, 2, 2, 3, 3, 2, 0, 0, 0, 0, 2, 3, 3, 2, 2, 0, 0, 0, 0, 0, 1, 5],
                [5, 1, 0, 0, 0, 0, 2, 2, 3, 3, 3, 3, 2, 0, 0, 2, 3, 3, 3, 3, 2, 2, 0, 0, 0, 0, 1, 5],
                [5, 0, 0, 0, 0, 2, 2, 3, 3, 7, 7, 3, 3, 2, 2, 3, 3, 7, 7, 3, 3, 2, 2, 0, 0, 0, 0, 5],
                [5, 0, 0, 6, 0, 2, 3, 3, 7, 7, 7, 7, 3, 3, 3, 3, 7, 7, 7, 7, 3, 3, 2, 0, 6, 0, 0, 5],
                [5, 0, 0, 0, 0, 2, 3, 3, 7, 7, 7, 7, 7, 3, 3, 7, 7, 7, 7, 7, 3, 3, 2, 0, 0, 0, 0, 5],
                [5, 0, 0, 0, 0, 2, 3, 3, 7, 7, 7, 7, 3, 3, 3, 3, 7, 7, 7, 7, 3, 3, 2, 0, 0, 0, 0, 5],
                [5, 0, 0, 6, 0, 2, 3, 3, 3, 7, 7, 3, 3, 2, 2, 3, 3, 7, 7, 3, 3, 2, 2, 0, 6, 0, 0, 5],
                [5, 0, 0, 0, 0, 2, 2, 3, 3, 3, 3, 3, 2, 0, 0, 2, 3, 3, 3, 3, 2, 2, 0, 0, 0, 0, 0, 5],
                [5, 1, 0, 0, 0, 0, 2, 2, 3, 3, 3, 2, 0, 0, 0, 0, 2, 3, 3, 2, 2, 0, 0, 0, 0, 0, 1, 5],
                [5, 1, 0, 0, 0, 0, 0, 2, 2, 2, 2, 0, 0, 0, 0, 0, 0, 2, 2, 2, 0, 0, 0, 0, 0, 0, 1, 5],
                [5, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 5],
                [5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5],
                [5, 1, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 1, 5],
                [5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5],
                [5, 5, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 5, 5],
                [5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5],
            ],
            portals: [
                { x: 4, y: 18, target: 'forest', label: 'Enchanted Forest' },
                { x: 23, y: 18, target: 'city', label: 'Raiku City' },
                { x: 13, y: 19, target: 'karaoke', label: 'Neon Lounge' },
            ]
        },

        karaoke: {
            name: 'Neon Lounge',
            cols: 24, rows: 20,
            spawnX: 12, spawnY: 14,
            map: [
                [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
                [1, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 1],
                [1, 5, 0, 0, 0, 0, 0, 0, 0, 3, 3, 3, 3, 3, 3, 0, 0, 0, 0, 0, 0, 0, 5, 1],
                [1, 5, 0, 0, 0, 0, 0, 0, 0, 3, 3, 3, 3, 3, 3, 0, 0, 0, 0, 0, 0, 0, 5, 1],
                [1, 5, 0, 0, 0, 0, 0, 0, 0, 3, 3, 3, 3, 3, 3, 0, 0, 0, 0, 0, 0, 0, 5, 1],
                [1, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 1],
                [1, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 1],
                [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
                [1, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 1],
                [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
                [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
                [1, 0, 0, 0, 0, 0, 7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 7, 0, 0, 0, 0, 0, 1],
                [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
                [1, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 1],
                [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
                [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
                [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
                [1, 5, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 5, 1],
                [1, 5, 5, 0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 5, 1],
                [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
            ],
            portals: [
                { x: 4, y: 17, target: 'forest', label: 'Enchanted Forest' },
                { x: 19, y: 17, target: 'city', label: 'Raiku City' },
                { x: 10, y: 18, target: 'lake', label: 'Crystal Lake' },
            ]
        },

        void: {
            name: 'The Void',
            cols: 22, rows: 18,
            spawnX: 11, spawnY: 14,
            map: [
                [5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5],
                [5, 5, 5, 5, 5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 5, 5, 5, 5, 5],
                [5, 5, 5, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 5, 5, 5],
                [5, 5, 1, 0, 0, 0, 0, 0, 0, 3, 3, 3, 3, 0, 0, 0, 0, 0, 0, 1, 5, 5],
                [5, 1, 0, 0, 0, 0, 0, 0, 3, 3, 7, 7, 3, 3, 0, 0, 0, 0, 0, 0, 1, 5],
                [5, 1, 0, 0, 0, 0, 0, 0, 3, 7, 7, 7, 7, 3, 0, 0, 0, 0, 0, 0, 1, 5],
                [5, 1, 0, 0, 0, 0, 0, 0, 0, 3, 3, 3, 3, 0, 0, 0, 0, 0, 0, 0, 1, 5],
                [5, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 5],
                [5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5],
                [5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5],
                [5, 1, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 2, 0, 0, 0, 0, 0, 0, 0, 1, 5],
                [5, 1, 0, 0, 4, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 4, 0, 0, 1, 5],
                [5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5],
                [5, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 5],
                [5, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 5],
                [5, 5, 5, 1, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 1, 5, 5, 5, 5],
                [5, 5, 5, 5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 5, 5, 5, 5, 5],
                [5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5],
            ],
            portals: [
                { x: 10, y: 15, target: 'forest', label: 'Return to Forest' },
            ]
        }
    };

    let current = 'forest';
    let waterFrame = 0;
    let waterTimer = 0;
    let portalFrame = 0;
    let portalTimer = 0;

    function getCurrent() { return worldDefs[current]; }
    function getCurrentId() { return current; }
    function setCurrent(id) { current = id; }

    function isSolid(col, row) {
        const w = worldDefs[current];
        if (col < 0 || col >= w.cols || row < 0 || row >= w.rows) return true;
        const tile = w.map[row][col];
        return !!SOLID_TYPES[current][tile];
    }

    function getTile(col, row) {
        const w = worldDefs[current];
        if (col < 0 || col >= w.cols || row < 0 || row >= w.rows) return 5;
        return w.map[row][col];
    }

    function update(dt) {
        waterTimer += dt;
        if (waterTimer > 400) { waterTimer = 0; waterFrame = (waterFrame + 1) % 4; }
        portalTimer += dt;
        if (portalTimer > 200) { portalTimer = 0; portalFrame = (portalFrame + 1) % 8; }
    }

    function getPortalAt(col, row) {
        const w = worldDefs[current];
        if (w.map[row] && w.map[row][col] === 8) {
            return w.portals.find(p => p.x === col && p.y === row);
        }
        return null;
    }

    function render(ctx, camX, camY, canvasW, canvasH) {
        const w = worldDefs[current];
        const startCol = Math.max(0, Math.floor(camX / T));
        const endCol = Math.min(w.cols - 1, Math.floor((camX + canvasW) / T));
        const startRow = Math.max(0, Math.floor(camY / T));
        const endRow = Math.min(w.rows - 1, Math.floor((camY + canvasH) / T));

        for (let r = startRow; r <= endRow; r++) {
            for (let c = startCol; c <= endCol; c++) {
                const tile = w.map[r][c];
                const x = c * T - camX;
                const y = r * T - camY;
                const v = (r * w.cols + c) % 4;

                drawTile(ctx, current, tile, x, y, v);
            }
        }
        if (current === 'forest' || current === 'lake') {
            for (let r = startRow; r <= endRow; r++) {
                for (let c = startCol; c <= endCol; c++) {
                    if (w.map[r][c] === 1) {
                        ctx.drawImage(SpriteGen.treeTile(), c * T - camX, r * T - camY - T);
                    }
                }
            }
        }
    }

    function drawTile(ctx, worldId, tile, x, y, v) {
        switch (worldId) {
            case 'forest':
                switch (tile) {
                    case 0: ctx.drawImage(SpriteGen.grassTile(v), x, y); break;
                    case 1: ctx.drawImage(SpriteGen.grassTile(v), x, y); break;
                    case 2: ctx.drawImage(SpriteGen.pathTile(v), x, y); break;
                    case 3: ctx.drawImage(SpriteGen.waterTile(waterFrame), x, y); break;
                    case 4: ctx.drawImage(SpriteGen.flowerTile(v), x, y); break;
                    case 5: ctx.drawImage(SpriteGen.denseTreeTile(), x, y); break;
                    case 6: ctx.drawImage(SpriteGen.bushTile(v), x, y); break;
                    case 7: ctx.drawImage(SpriteGen.stoneTile(), x, y); break;
                    case 8: ctx.drawImage(SpriteGen.grassTile(v), x, y); ctx.drawImage(SpriteGen.portalTile(portalFrame), x, y); break;
                } break;
            case 'city':
                switch (tile) {
                    case 0: ctx.drawImage(SpriteGen.cityFloorTile(v), x, y); break;
                    case 1: ctx.drawImage(SpriteGen.buildingTile(v), x, y); break;
                    case 2: ctx.drawImage(SpriteGen.roadTile(v), x, y); break;
                    case 3: ctx.drawImage(SpriteGen.waterTile(waterFrame), x, y); break;
                    case 4: ctx.drawImage(SpriteGen.lampTile(), x, y); break;
                    case 5: ctx.drawImage(SpriteGen.buildingTile(2), x, y); break;
                    case 7: ctx.drawImage(SpriteGen.stoneTile(), x, y); break;
                    case 8: ctx.drawImage(SpriteGen.cityFloorTile(v), x, y); ctx.drawImage(SpriteGen.portalTile(portalFrame), x, y); break;
                    default: ctx.drawImage(SpriteGen.cityFloorTile(v), x, y); break;
                } break;
            case 'lake':
                switch (tile) {
                    case 0: ctx.drawImage(SpriteGen.grassTile(v), x, y); break;
                    case 1: ctx.drawImage(SpriteGen.grassTile(v), x, y); break;
                    case 2: ctx.drawImage(SpriteGen.sandTile(v), x, y); break;
                    case 3: ctx.drawImage(SpriteGen.waterTile(waterFrame), x, y); break;
                    case 4: ctx.drawImage(SpriteGen.flowerTile(v), x, y); break;
                    case 5: ctx.drawImage(SpriteGen.denseTreeTile(), x, y); break;
                    case 6: ctx.drawImage(SpriteGen.reedseTile(v), x, y); break;
                    case 7: ctx.drawImage(SpriteGen.deepWaterTile(waterFrame), x, y); break;
                    case 8: ctx.drawImage(SpriteGen.grassTile(v), x, y); ctx.drawImage(SpriteGen.portalTile(portalFrame), x, y); break;
                } break;
            case 'karaoke':
                switch (tile) {
                    case 0: ctx.drawImage(SpriteGen.karaFloorTile(v), x, y); break;
                    case 1: ctx.drawImage(SpriteGen.wallTile(v), x, y); break;
                    case 2: ctx.drawImage(SpriteGen.roadTile(v), x, y); break;
                    case 3: ctx.drawImage(SpriteGen.stageTile(), x, y); break;
                    case 4: ctx.drawImage(SpriteGen.lampTile(), x, y); break;
                    case 5: ctx.drawImage(SpriteGen.wallTile(1), x, y); break;
                    case 7: ctx.drawImage(SpriteGen.stoneTile(), x, y); break;
                    case 8: ctx.drawImage(SpriteGen.karaFloorTile(v), x, y); ctx.drawImage(SpriteGen.portalTile(portalFrame), x, y); break;
                    default: ctx.drawImage(SpriteGen.karaFloorTile(v), x, y); break;
                } break;
            case 'void':
                switch (tile) {
                    case 0: // void floor
                        ctx.fillStyle = '#0d0d1a';
                        ctx.fillRect(x, y, T, T);
                        if (v % 3 === 0) {
                            ctx.strokeStyle = 'rgba(128,0,255,0.15)';
                            ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(x, y + T / 2); ctx.lineTo(x + T, y + T / 3); ctx.stroke();
                        }
                        break;
                    case 1: // void wall
                        ctx.fillStyle = '#050510';
                        ctx.fillRect(x, y, T, T);
                        ctx.strokeStyle = 'rgba(128,0,255,0.2)';
                        ctx.lineWidth = 1;
                        ctx.strokeRect(x + 1, y + 1, T - 2, T - 2);
                        break;
                    case 2: // corruption path
                        ctx.fillStyle = '#1a0a2e';
                        ctx.fillRect(x, y, T, T);
                        ctx.fillStyle = 'rgba(192,254,56,0.05)';
                        ctx.fillRect(x + 2, y + 2, T - 4, T - 4);
                        break;
                    case 3: // void pool
                        ctx.fillStyle = '#0a0020';
                        ctx.fillRect(x, y, T, T);
                        const voidPulse = 0.1 + Math.sin(Date.now() / 800 + x * 0.1) * 0.05;
                        ctx.fillStyle = `rgba(128,0,255,${voidPulse})`;
                        ctx.fillRect(x, y, T, T);
                        break;
                    case 4: // energy pillar (not solid)
                        ctx.fillStyle = '#0d0d1a';
                        ctx.fillRect(x, y, T, T);
                        const glow = 0.3 + Math.sin(Date.now() / 500 + y * 0.2) * 0.2;
                        ctx.fillStyle = `rgba(192,254,56,${glow})`;
                        ctx.beginPath(); ctx.arc(x + T / 2, y + T / 2, 6, 0, Math.PI * 2); ctx.fill();
                        ctx.fillStyle = `rgba(192,254,56,${glow * 0.3})`;
                        ctx.beginPath(); ctx.arc(x + T / 2, y + T / 2, 12, 0, Math.PI * 2); ctx.fill();
                        break;
                    case 5: // dense void
                        ctx.fillStyle = '#020208';
                        ctx.fillRect(x, y, T, T);
                        break;
                    case 7: // deep void
                        ctx.fillStyle = '#000008';
                        ctx.fillRect(x, y, T, T);
                        const dp = 0.05 + Math.sin(Date.now() / 1200 + x * 0.05 + y * 0.07) * 0.03;
                        ctx.fillStyle = `rgba(80,0,180,${dp})`;
                        ctx.fillRect(x, y, T, T);
                        break;
                    case 8: // portal
                        ctx.fillStyle = '#0d0d1a';
                        ctx.fillRect(x, y, T, T);
                        ctx.drawImage(SpriteGen.portalTile(portalFrame), x, y);
                        break;
                    default:
                        ctx.fillStyle = '#0d0d1a';
                        ctx.fillRect(x, y, T, T);
                        break;
                } break;
        }
    }

    return {
        T, getCurrent, getCurrentId, setCurrent, isSolid, getTile,
        update, render, getPortalAt, worldDefs,
        getWidth: () => worldDefs[current].cols * T,
        getHeight: () => worldDefs[current].rows * T,
    };
})();

const SaveManager = (() => {
    const SAVE_KEY = 'raiku_rpg_save';

    function hasSave() {
        return !!localStorage.getItem(SAVE_KEY);
    }

    function saveGame() {
        try {
            const data = {
                version: 2,
                timestamp: Date.now(),
                player: {
                    name: Player.getName(),
                    charStyle: Player.getCharStyle(),
                    x: Player.getX(),
                    y: Player.getY(),
                },
                world: Worlds.getCurrentId(),
                tokens: QuestTracker.exportState(),
                journal: Journal.exportState(),
                worldmap: WorldMap.exportState(),
                npc: NPC.exportState(),
                quiz: Quiz.exportState(),
                achievements: QuestTracker.exportAchievements(),
            };
            localStorage.setItem(SAVE_KEY, JSON.stringify(data));
            return true;
        } catch (e) {
            console.warn('Save failed:', e);
            return false;
        }
    }

    function loadGame() {
        try {
            const raw = localStorage.getItem(SAVE_KEY);
            if (!raw) return null;
            return JSON.parse(raw);
        } catch (e) {
            console.warn('Load failed:', e);
            return null;
        }
    }

    function deleteSave() {
        localStorage.removeItem(SAVE_KEY);
    }

    function getSaveInfo() {
        const data = loadGame();
        if (!data) return null;
        const date = new Date(data.timestamp);
        return {
            name: data.player.name,
            world: data.world,
            tokens: data.tokens ? data.tokens.count : 0,
            date: date.toLocaleDateString([], { year: 'numeric', month: 'short', day: 'numeric' }),
            time: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
    }

    return { hasSave, saveGame, loadGame, deleteSave, getSaveInfo };
})();

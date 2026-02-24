const CharCreate = (() => {
    let selectedChar = SpriteGen.defaultChars[0];
    let playerName = 'Adventurer';
    let titleCanvas = null;
    let titleCtx = null;

    function init() {
        const grid = document.getElementById('charGrid');
        if (!grid) return;
        titleCanvas = document.createElement('canvas');
        titleCanvas.id = 'titleCanvas';
        titleCanvas.style.cssText = 'position:fixed;inset:0;z-index:1001;width:100vw;height:100vh;';
        document.body.appendChild(titleCanvas);
        titleCtx = titleCanvas.getContext('2d');
        titleCanvas.width = window.innerWidth;
        titleCanvas.height = window.innerHeight;
        TitleScreen.initInput();
        document.getElementById('charCreate').style.display = 'none';
        let lastTime = performance.now();
        function titleLoop(time) {
            if (!TitleScreen.isActive()) {
                titleCanvas.remove();
                showMainMenu();
                return;
            }
            const dt = Math.min(time - lastTime, 50);
            lastTime = time;
            TitleScreen.update(dt);
            TitleScreen.render(titleCtx, titleCanvas.width, titleCanvas.height);
            requestAnimationFrame(titleLoop);
        }
        requestAnimationFrame(titleLoop);
        SpriteGen.defaultChars.forEach((ch, i) => {
            const div = document.createElement('div');
            div.className = 'char-option' + (i === 0 ? ' selected' : '');
            div.dataset.index = i;

            const preview = SpriteGen.charPreview(ch);
            preview.style.width = '48px';
            preview.style.height = '64px';
            div.appendChild(preview);

            const name = document.createElement('span');
            name.className = 'char-name';
            name.textContent = ch.name;
            div.appendChild(name);

            div.addEventListener('click', () => {
                document.querySelectorAll('.char-option').forEach(el => el.classList.remove('selected'));
                div.classList.add('selected');
                selectedChar = ch;
            });

            grid.appendChild(div);
        });
    }

    function showMainMenu() {
        const createEl = document.getElementById('charCreate');
        createEl.style.display = 'flex';
        const loadSection = document.getElementById('loadGameSection');
        const saveInfo = SaveManager.getSaveInfo();

        if (saveInfo && loadSection) {
            loadSection.style.display = 'block';
            const infoEl = document.getElementById('saveInfoText');
            if (infoEl) {
                infoEl.textContent = `${saveInfo.name} — ${saveInfo.world} — 💰${saveInfo.tokens} — ${saveInfo.date} ${saveInfo.time}`;
            }
        } else if (loadSection) {
            loadSection.style.display = 'none';
        }
    }

    function startGame() {
        const nameInput = document.getElementById('playerName');
        playerName = (nameInput && nameInput.value.trim()) || 'Adventurer';

        const charStyle = { ...selectedChar };
        SaveManager.deleteSave();
        document.getElementById('charCreate').style.display = 'none';
        document.getElementById('loading').style.display = 'flex';
        document.getElementById('loadWorldName').textContent = 'Entering Enchanted Forest...';

        Audio.init();
        SpriteGen.clearCache();

        setTimeout(() => {
            document.getElementById('loading').style.display = 'none';
            document.getElementById('gameCanvas').style.display = 'block';
            Game.init(playerName, charStyle);
            setTimeout(() => SaveManager.saveGame(), 500);
        }, 1500);
    }

    function loadGameSave() {
        const saveData = SaveManager.loadGame();
        if (!saveData) return;

        document.getElementById('charCreate').style.display = 'none';
        document.getElementById('loading').style.display = 'flex';
        document.getElementById('loadWorldName').textContent = 'Loading save...';
        document.getElementById('loadTip').textContent = `Welcome back, ${saveData.player.name}!`;

        Audio.init();
        SpriteGen.clearCache();

        setTimeout(() => {
            document.getElementById('loading').style.display = 'none';
            document.getElementById('gameCanvas').style.display = 'block';
            Game.loadFromSave(saveData);
        }, 1500);
    }

    function deleteSave() {
        SaveManager.deleteSave();
        const loadSection = document.getElementById('loadGameSection');
        if (loadSection) loadSection.style.display = 'none';
    }

    function getName() { return playerName; }
    function getCharStyle() { return selectedChar; }

    window.addEventListener('DOMContentLoaded', () => { init(); });

    return { startGame, loadGameSave, deleteSave, getName, getCharStyle };
})();

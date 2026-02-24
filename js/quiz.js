const Quiz = (() => {
    let active = false;
    let passed = false;
    let currentQ = 0;
    let score = 0;
    let selectedAnswer = -1;
    let showResult = false;
    let resultTimer = 0;
    let quizDone = false;

    const questions = [
        {
            q: 'What is Raiku?',
            a: ['A new Layer 2 blockchain', 'An execution coordination layer for Solana', 'A cryptocurrency wallet', 'A DeFi protocol'],
            correct: 1
        },
        {
            q: 'What does siQoS stand for?',
            a: ['Simple Quality of Service', 'Slot Inclusion Quality of Service', 'Secure Input Query of State', 'Standard Interface QoS'],
            correct: 1
        },
        {
            q: 'What are the two execution models Raiku supports?',
            a: ['Fast and Slow', 'JIT and AOT', 'Sync and Async', 'Push and Pull'],
            correct: 1
        },
        {
            q: 'What problem does Raiku solve?',
            a: ['Slow block times', 'Uncertain transaction execution', 'High gas fees', 'Network downtime'],
            correct: 1
        },
        {
            q: 'How quickly can Raiku deliver pre-confirmations?',
            a: ['Under 1 second', 'Under 100ms', 'Under 30ms', 'Under 10 minutes'],
            correct: 2
        },
    ];

    function start() {
        active = true; currentQ = 0; score = 0;
        selectedAnswer = -1; showResult = false; quizDone = false;
    }

    function selectAnswer(idx) {
        if (showResult || quizDone) return;
        selectedAnswer = idx;
        showResult = true;
        resultTimer = 1500;
        if (idx === questions[currentQ].correct) {
            score++;
            Audio.playQuizCorrect();
        } else {
            Audio.playQuizWrong();
        }
    }

    function nextQuestion() {
        currentQ++;
        selectedAnswer = -1;
        showResult = false;
        if (currentQ >= questions.length) {
            quizDone = true;
            if (score >= 3) { passed = true; QuestTracker.checkAchievements(); }
        }
    }

    function update(dt) {
        if (!active) return;
        if (showResult) {
            resultTimer -= dt;
            if (resultTimer <= 0) nextQuestion();
        }
    }

    function render(ctx, W, H) {
        if (!active) return;

        ctx.fillStyle = 'rgba(10,10,30,0.92)';
        ctx.fillRect(0, 0, W, H);

        const bw = Math.min(500, W - 80), bh = 320;
        const bx = (W - bw) / 2, by = (H - bh) / 2;

        ctx.fillStyle = 'rgba(18,18,42,0.98)';
        ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 12); ctx.fill();
        ctx.strokeStyle = '#c0fe38'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 12); ctx.stroke();

        if (quizDone) {
            ctx.fillStyle = '#c0fe38';
            ctx.font = '14px "Press Start 2P", monospace';
            ctx.textAlign = 'center';
            ctx.fillText('QUIZ COMPLETE!', W / 2, by + 50);

            ctx.fillStyle = score >= 3 ? '#45a049' : '#e74c3c';
            ctx.font = '20px "Press Start 2P", monospace';
            ctx.fillText(`${score}/${questions.length}`, W / 2, by + 100);

            ctx.fillStyle = '#ecf0f1';
            ctx.font = '8px "Press Start 2P", monospace';
            ctx.fillText(score >= 3 ? '🏆 You passed! Great Raiku knowledge!' : '❌ Try again after learning more!', W / 2, by + 140);

            ctx.fillStyle = '#7f8c8d';
            ctx.font = '7px "Press Start 2P", monospace';
            ctx.fillText('Press [ESC] to close', W / 2, by + bh - 20);
            return;
        }
        ctx.fillStyle = '#c0fe38';
        ctx.font = '8px "Press Start 2P", monospace';
        ctx.textAlign = 'left';
        ctx.fillText(`Question ${currentQ + 1}/${questions.length}`, bx + 20, by + 25);

        ctx.fillStyle = '#ecf0f1';
        ctx.font = '9px "Press Start 2P", monospace';
        ctx.textAlign = 'center';
        const q = questions[currentQ];
        const words = q.q.split(' ');
        let line = '', lines = [];
        for (const w of words) {
            const t = line ? line + ' ' + w : w;
            if (ctx.measureText(t).width > bw - 60 && line) { lines.push(line); line = w; }
            else line = t;
        }
        if (line) lines.push(line);
        lines.forEach((l, i) => ctx.fillText(l, W / 2, by + 55 + i * 16));
        const ansY = by + 95 + lines.length * 16;
        q.a.forEach((answer, i) => {
            const ay = ansY + i * 45;
            const isSelected = selectedAnswer === i;
            const isCorrect = i === q.correct;

            let bg = '#1a1a3e';
            if (showResult && isSelected && isCorrect) bg = 'rgba(69,160,73,0.5)';
            else if (showResult && isSelected && !isCorrect) bg = 'rgba(231,76,60,0.5)';
            else if (showResult && isCorrect) bg = 'rgba(69,160,73,0.3)';

            ctx.fillStyle = bg;
            ctx.beginPath(); ctx.roundRect(bx + 20, ay, bw - 40, 36, 6); ctx.fill();
            ctx.strokeStyle = isSelected ? '#c0fe38' : '#2a2a5e'; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.roundRect(bx + 20, ay, bw - 40, 36, 6); ctx.stroke();

            ctx.fillStyle = '#c0fe38';
            ctx.font = '8px "Press Start 2P", monospace';
            ctx.textAlign = 'left';
            ctx.fillText(`${i + 1}`, bx + 30, ay + 22);

            ctx.fillStyle = '#ecf0f1';
            ctx.font = '7px "Press Start 2P", monospace';
            ctx.fillText(answer, bx + 50, ay + 22);
        });
    }

    function close() { active = false; }
    function isActive() { return active; }
    function isPassed() { return passed; }

    function initInput() {
        window.addEventListener('keydown', e => {
            if (!active) return;
            if (e.key === 'Escape') { close(); return; }
            if (showResult || quizDone) return;
            const n = parseInt(e.key);
            if (n >= 1 && n <= 4) selectAnswer(n - 1);
        });
    }
    function exportState() { return { passed }; }
    function importState(state) {
        if (!state) return;
        if (state.passed) passed = true;
    }

    return { start, update, render, close, isActive, isPassed, initInput, exportState, importState };
})();

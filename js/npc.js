const NPC = (() => {
    const INTERACT_DIST = 50;
    let nearestNPC = null;
    let activeNPCs = [];
    let talkedTo = new Set(); // NPC memory
    let interactionCount = {}; // Track how many times each NPC talked to
    function getRelationship(npcId) {
        const count = interactionCount[npcId] || 0;
        if (count === 0) return { level: 'Stranger', color: '#7f8c8d', icon: '?' };
        if (count < 3) return { level: 'Acquaintance', color: '#3498db', icon: 'â—' };
        if (count < 6) return { level: 'Friend', color: '#f39c12', icon: 'â˜…' };
        return { level: 'Ally', color: '#c0fe38', icon: 'â™¦' };
    }
    function isMidnight() {
        const now = new Date();
        return now.getHours() === 0;
    }
    const midnightDialogues = [
        "...*static*... The execution layer whispers at midnight...",
        "In the quiet hours, the blockchain reveals its secrets... Raiku's roadmap holds surprises...",
        "Sub-10ms confirmations are being tested in the shadows... You didn't hear it from me...",
        "The Void remembers those who visit at midnight. Seek the broken node...",
    ];
    const worldNPCs = {
        forest: [
            {
                id: 'robin', name: 'Robin', type: 'custom', customId: 'robin',
                x: 6, y: 5, isCustom: true,
                dialogue: [
                    "Welcome, traveler! I'm Robin. Let me tell you about Raiku...",
                    "Raiku is an execution layer that makes transaction execution on Solana PREDICTABLE by turning blockspace into a schedulable, market-priced resource.",
                    "Think of Solana as a super-fast highway. When traffic is light, everything flows. But when traffic spikes, cars pile up and miss exits.",
                    "Raiku is NOT a new blockchain, NOT a Layer 2. It's a COORDINATION LAYER between Solana's validators, execution environments, and builders.",
                    "Think of Raiku as reserved bandwidth: you pay for a guaranteed execution window, and the system delivers exactly that!",
                    "Learn more at raikuhandbook.org!"
                ],
                returnDialogue: [
                    "Welcome back! Remember, Raiku makes blockspace PREDICTABLE. Have you explored the other worlds yet?",
                    "Try pressing M to see the World Map, or J to review your Knowledge Journal!"
                ],
                friendDialogue: [
                    "You're becoming quite the Raiku expert! Here's a deeper insight...",
                    "Raiku's architecture is designed for COMPOSABILITY. Different protocols can share execution guarantees!",
                    "This means DeFi, NFTs, and gaming can all benefit from the SAME scheduling infrastructure."
                ],
                allyDialogue: [
                    "My most trusted ally! Let me share something exclusive...",
                    "The team is working on cross-chain execution guarantees. Imagine Raiku-level certainty across MULTIPLE chains!",
                    "You've truly mastered Raiku's vision. I'm proud of you! ðŸŒŸ"
                ]
            },
            {
                id: 'frianowzki', name: 'Frianowzki', type: 'custom', customId: 'frianowzki',
                x: 20, y: 6, isCustom: true,
                dialogue: [
                    "Hey there! I'm Frianowzki. Let me share the CORE CONCEPTS of Raiku with you...",
                    "1) DETERMINISTIC EXECUTION: Transaction inclusion and timing are known in advance. Not guessed through fees!",
                    "2) BLOCKSPACE AS A MARKET: Blockspace is limited execution capacity. Raiku treats it as a market where users explicitly pay for guarantees.",
                    "3) EXECUTION vs CONSENSUS: Consensus decides what the network agrees on. Execution decides HOW and WHEN transactions run.",
                    "4) siQoS (Slot Inclusion Quality of Service): Raiku's execution guarantee!",
                    "5) SCHEDULING vs RACING: Raiku replaces racing with scheduling - choose when, pay for guarantees, done!"
                ],
                returnDialogue: [
                    "Back for more? The 5 core concepts of Raiku are: Deterministic Execution, Blockspace Markets, Execution vs Consensus, siQoS, and Scheduling!",
                    "Keep exploring and collecting $RAIKU tokens!"
                ]
            },
            {
                id: 'guard', name: 'Guard Captain', type: 'guard',
                x: 4, y: 10,
                dialogue: [
                    "Halt! I'm the Guard Captain. Let me explain WHY Raiku exists...",
                    "The core problem: EXECUTION IS UNCERTAIN. On Solana today, sending a transaction does NOT guarantee it will execute!",
                    "Even valid transactions with high fees can be DROPPED during congestion.",
                    "Priority fees only increase the PROBABILITY of inclusion - not a guarantee!",
                    "Without guarantees, liquidations, institutional trading, and AI agents become UNRELIABLE. Raiku fixes all of this!"
                ],
                returnDialogue: ["Remember soldier: execution uncertainty is the enemy! Raiku provides the armor of GUARANTEED inclusion."]
            },
            {
                id: 'scholar', name: 'Scholar', type: 'scholar',
                x: 15, y: 7,
                dialogue: [
                    "Ah, a seeker of knowledge! I study the ancient scrolls of blockchain lore...",
                    "Raiku operates at the EXECUTION COORDINATION LAYER between users and block builders.",
                    "Execution flow: Users submit â†’ Raiku organizes â†’ Blockspace allocated â†’ Builders construct â†’ Validators finalize.",
                    "OPEN BLOCK BUILDING: Multiple builders compete to construct optimal blocks under predefined rules!"
                ],
                returnDialogue: ["Back to study? Remember: execution is coordinated BEFORE block construction. That's the Raiku way!"]
            },
            {
                id: 'ghost', name: '???', type: 'wanderer',
                x: 2, y: 20, isHidden: true,
                dialogue: [
                    "...you found me. Few ever look in the forgotten corners...",
                    "I am the Ghost of Transactions Past. I represent every dropped transaction on Solana.",
                    "Millions of us... lost to congestion, racing, uncertain fees...",
                    "But Raiku gives us hope. With deterministic execution, no transaction need be lost again.",
                    "Here's my secret: When ALL worlds reveal their truth, a hidden path opens to THE VOID.",
                    "Seek the portal that appears only when the cosmos align... ðŸŒ€"
                ],
                returnDialogue: ["The Void awaits those who are truly prepared... Have you talked to every soul in every world?"]
            },
        ],

        city: [
            {
                id: 'mic', name: 'MIC', type: 'custom', customId: 'mic',
                x: 10, y: 4, isCustom: true,
                dialogue: [
                    "Welcome to Raiku City! I'm MIC. Let me explain HOW Raiku works...",
                    "Raiku coordinates execution BEFORE blocks are built. Open block building, global accounts, deterministic scheduling!",
                    "GLOBAL ACCOUNTS: Shared coordination points that enforce execution ordering and prevent conflicts.",
                    "Raiku delivers deterministic execution and low-latency performance by placing high-performance compute WHERE transactions happen.",
                    "We make Solana inevitable. Follow our journey at x.com/raikucom!"
                ],
                returnDialogue: ["Hey again! Remember: Global Accounts are the key to deterministic scheduling. Raiku makes Solana inevitable!"]
            },
            {
                id: 'offmylawn', name: 'offmylawn', type: 'custom', customId: 'offmylawn',
                x: 18, y: 10, isCustom: true,
                dialogue: [
                    "Hello! I'm offmylawn. Let me tell you about JIT vs AOT!",
                    "JIT (Just-In-Time): For IMMEDIATE execution. Sealed-bid auction. For liquidations and arbitrage!",
                    "AOT (Ahead-Of-Time): SCHEDULE execution in a future slot. English auction with predictable pricing!",
                    "Raiku supports BOTH because real systems need immediate reactions AND long-term planning!"
                ],
                returnDialogue: ["JIT for speed, AOT for planning. That's the dual-execution model that makes Raiku powerful!"]
            },
            {
                id: 'mayor', name: 'Mayor', type: 'mayor',
                x: 14, y: 14,
                dialogue: [
                    "Greetings! I am the Mayor. Let me share our vision for INSTITUTIONAL ADOPTION...",
                    "The SLOT MARKETPLACE transforms blockspace into a GUARANTEED, programmable resource.",
                    "siQoS vs Priority Fees: Priority fees are probabilistic. siQoS is DETERMINISTIC!",
                    "BANDWIDTH MARKETS: Apps purchase guaranteed execution capacity OVER TIME. Predictable performance!",
                    "RFQ & Institutional Execution: On-chain Request for Quote with guaranteed inclusion!"
                ],
                returnDialogue: ["The future of institutional adoption is here. Bandwidth markets + Global Accounts + RFQ = complete execution stack!"]
            },
            {
                id: 'quizmaster', name: 'Quiz Master', type: 'engineer',
                x: 4, y: 13,
                dialogue: [
                    "Hello! I'm the Quiz Master. Think you know enough about Raiku?",
                    "Talk to more NPCs to learn about Raiku, then come back and test your knowledge!",
                    "When you're ready, I'll quiz you on 5 questions about Raiku's technology."
                ],
                isQuizNPC: true,
                returnDialogue: ["Ready for the quiz? Press E to start! ðŸ§ "]
            },
        ],

        lake: [
            {
                id: 'tulenka', name: 'tulenka', type: 'custom', customId: 'tulenka',
                x: 3, y: 8, isCustom: true,
                dialogue: [
                    "Ahoy! Welcome to Crystal Lake. I'm tulenka!",
                    "Raiku's AOT model: SCHEDULE Future Slot execution. English auctions. Guaranteed execution.",
                    "Best for: Institutional trades, RFQs, AI agent workflows, DePIN coordination!",
                    "Blockspace is a SCARCE resource. Raiku lets you RESERVE compute like other industries do!"
                ],
                returnDialogue: ["The AOT model is like reserving a table at a restaurant. You KNOW you'll get a seat!"]
            },
            {
                id: 'kkmoat', name: 'kkmoat', type: 'custom', customId: 'kkmoat',
                x: 20, y: 5, isCustom: true,
                dialogue: [
                    "Welcome aboard! I'm kkmoat. Let me tell you about USE CASES!",
                    "AI AGENTS: Autonomous agents execute reliably using AOT. Fully autonomous on-chain behavior!",
                    "DePIN: Synchronized execution for decentralized infrastructure. Coordinated state updates!",
                    "GAMING: Failed transactions break immersion. Raiku lets devs ASSUME execution will succeed!"
                ],
                returnDialogue: ["Every use case needs ONE thing: GUARANTEED EXECUTION. Raiku delivers!"]
            },
            {
                id: 'wanderer1', name: 'Wanderer Kai', type: 'wanderer',
                x: 14, y: 16,
                dialogue: [
                    "I'm Wanderer Kai. Let me share Raiku's GLOSSARY...",
                    "BLOCKSPACE: Limited execution capacity. SLOT: Fixed execution window. Both SCHEDULABLE with Raiku!",
                    "DETERMINISTIC EXECUTION: Guaranteed in advance. MEV: Value from tx reordering. Raiku reduces waste!",
                    "EXECUTION GUARANTEE: A commitment that a transaction WILL execute or penalties apply!"
                ],
                returnDialogue: ["Knowledge is power. Keep learning and you'll master the Raiku ecosystem!"]
            },
            {
                id: 'trader', name: 'Trader Yuki', type: 'trader',
                x: 22, y: 14,
                dialogue: [
                    "Hey! Trader Yuki here. I do HIGH-FREQUENCY TRADING on Solana.",
                    "HFT needs ultra-low latency and ABSOLUTE certainty. Raiku delivers sub-30ms pre-confirmations!",
                    "Integrate with TWO LINES of code using Raiku Lite mode. Seamless with Agave and Firedancer!",
                    "Validators can run the Raiku Sidecar to sell tailored blockspace directly to builders!"
                ],
                returnDialogue: ["Sub-30ms. Two lines of code. That's all you need. Raiku Lite mode is a game-changer!"]
            }
        ],

        karaoke: [
            {
                id: 'slimzy', name: 'Slimzy', type: 'custom', customId: 'slimzy',
                x: 12, y: 4, isCustom: true,
                dialogue: [
                    "ðŸŽ¤ Welcome to the Neon Lounge! I'm Slimzy!",
                    "ðŸŽµ Raiku brings ENTERPRISE-GRADE CERTAINTY to Solana infrastructure!",
                    "ðŸŽµ Empowering businesses to build on-chain FASTER, more RELIABLY!",
                    "ðŸŽµ Deterministic execution! Guaranteed outcomes! Low latency!",
                    "ðŸŽµ Two lines of code. Sub-30ms confirmations. Raiku makes Solana INEVITABLE! ðŸŽ¶"
                ],
                returnDialogue: ["ðŸŽ¤ Encore! Raiku, Raiku, making Solana... INEVITABLE! ðŸŽ¶"]
            },
            {
                id: 'david', name: 'David', type: 'custom', customId: 'david',
                x: 6, y: 8, isCustom: true,
                dialogue: [
                    "Yo! David here, spinning beats of BLOCKCHAIN INNOVATION!",
                    "HFT firms need <30ms confirmations. Institutions need deterministic ordering.",
                    "Without guarantees, large-scale businesses CAN'T reliably operate on blockchain.",
                    "Raiku is traffic control for Solana's execution layer - SCHEDULED, COORDINATED, EXECUTED!"
                ],
                returnDialogue: ["Still vibing? Raiku is the bass drop that blockchain needed. Guaranteed execution hits different! ðŸŽµ"]
            },
            {
                id: 'bartender', name: 'Bartender Neo', type: 'bartender',
                x: 18, y: 8,
                dialogue: [
                    "Welcome to my bar! I'm Neo. While mixing drinks, I mix KNOWLEDGE...",
                    "BANDWIDTH MARKETS: Predictable performance, stable costs, reliable UX!",
                    "GLOBAL ACCOUNTS: Deterministic ordering. No conflicting execution!",
                    "EXECUTION GUARANTEES: Raiku sells GUARANTEES, not just ACCESS. A paradigm shift! ðŸ¹"
                ],
                returnDialogue: ["Another round of knowledge? Bandwidth + Global Accounts + Guarantees = RELIABLE Solana! ðŸ¹"]
            },
            {
                id: 'soundtech', name: 'Sound Tech', type: 'smith',
                x: 12, y: 12,
                dialogue: [
                    "Hey, I'm the Sound Tech. Validators keep Solana running, just like I keep the sound running!",
                    "Validators monetize via Raiku! Run the lightweight Raiku SIDECAR plugin.",
                    "No new consensus, no chain modifications. Same validators, new capabilities!",
                    "Raiku preserves Solana's performance while enabling reliable applications. Tech harmony! ðŸ”Š"
                ],
                returnDialogue: ["Sidecar plugin: additional revenue for validators with minimal overhead. Sound check complete! ðŸ”Š"]
            },
        ],

        void: [
            {
                id: 'oracle', name: 'The Oracle', type: 'scholar',
                x: 11, y: 7,
                dialogue: [
                    "...*the air crackles with energy*...",
                    "Welcome to The Void. The space between execution and consensus.",
                    "You've traveled far. Explored forests, cities, lakes, and lounges.",
                    "But this... this is where it all comes together.",
                    "This entire world â€” every pixel, every NPC, every token you collected...",
                    "...runs on the CONCEPT that Raiku embodies: DETERMINISTIC, SCHEDULABLE execution.",
                    "The game you're playing IS the demo. The execution layer IS the game.",
                    "META, isn't it? ðŸŒ€",
                    "Now... speak with The Skeptic. If you can convince them, you'll unlock the ultimate truth."
                ],
                returnDialogue: [
                    "The Void reveals all to those who listen. Have you debated The Skeptic yet?",
                    "Only by defending what you've learned can you truly understand it."
                ]
            },
            {
                id: 'skeptic', name: 'The Skeptic', type: 'guard',
                x: 5, y: 10, isDebateNPC: true,
                dialogue: [
                    "âš”ï¸ Ah, another believer. I am The Skeptic.",
                    "I've heard ALL the claims. Deterministic execution? Guaranteed inclusion?",
                    "Let's put your knowledge to the TEST. Not a quiz with right answers...",
                    "...but a DEBATE. Defend Raiku against my challenges.",
                    "Press E when you're ready to debate! âš”ï¸"
                ],
                returnDialogue: [
                    "Ready to debate? I have three challenges for you.",
                    "Defend Raiku's value proposition, and I'll acknowledge your mastery. âš”ï¸"
                ],
                debateDialogue: [
                    {
                        challenge: "Challenge 1: Priority fees already sort transactions by value. Why do we need Raiku?",
                        options: [
                            { text: "Priority fees are probabilistic, not guaranteed. Raiku provides DETERMINISTIC inclusion.", correct: true },
                            { text: "Priority fees are too expensive for small users.", correct: false },
                            { text: "Priority fees work fine actually.", correct: false },
                        ]
                    },
                    {
                        challenge: "Challenge 2: Solana is already fast enough. Why add another layer?",
                        options: [
                            { text: "Speed without certainty is useless for institutions and AI agents.", correct: true },
                            { text: "Solana is not fast enough.", correct: false },
                            { text: "More layers always make things better.", correct: false },
                        ]
                    },
                    {
                        challenge: "Challenge 3: Won't scheduling execution add latency and complexity?",
                        options: [
                            { text: "Raiku's JIT mode provides sub-30ms confirmations. AOT adds planning without sacrificing speed.", correct: true },
                            { text: "Yes, but the tradeoff is worth it.", correct: false },
                            { text: "Complexity is unavoidable in blockchain.", correct: false },
                        ]
                    }
                ]
            },
            {
                id: 'void_wanderer', name: 'Echo', type: 'wanderer',
                x: 16, y: 12,
                dialogue: [
                    "I am Echo... a fragment of every conversation you've had in this world.",
                    "All the knowledge you've gathered â€” it echoes through The Void.",
                    "Raiku isn't just technology. It's a PHILOSOPHY.",
                    "The philosophy that execution should be PREDICTABLE, FAIR, and GUARANTEED.",
                    "When you leave The Void, carry this truth with you... ðŸŒŸ"
                ],
                returnDialogue: ["The echoes never fade. They become part of the blockchain... forever."]
            }
        ]
    };
    let debateActive = false;
    let debateStage = 0;
    let debateNPC = null;
    let debateScore = 0;

    function startDebate(npc) {
        debateActive = true;
        debateStage = 0;
        debateNPC = npc;
        debateScore = 0;
        showDebateChallenge();
    }

    function showDebateChallenge() {
        if (!debateNPC || !debateNPC.debateDialogue) return;
        if (debateStage >= debateNPC.debateDialogue.length) {
            endDebate();
            return;
        }
        const ch = debateNPC.debateDialogue[debateStage];
        const optionTexts = ch.options.map((o, i) => `[${i + 1}] ${o.text}`);
        const lines = [ch.challenge, '', ...optionTexts, '', 'Press 1, 2, or 3 to choose your argument.'];
        Dialogue.start('The Skeptic', 'guard', lines);
    }

    function handleDebateChoice(choice) {
        if (!debateActive || !debateNPC) return;
        const ch = debateNPC.debateDialogue[debateStage];
        if (choice < 0 || choice >= ch.options.length) return;

        if (ch.options[choice].correct) {
            debateScore++;
            Dialogue.start('The Skeptic', 'guard', [
                '...well argued. I concede this point. âœ“',
                'Your understanding of Raiku runs deep.'
            ]);
        } else {
            Dialogue.start('The Skeptic', 'guard', [
                'Hmm, not quite. That argument has gaps.',
                "But I'll give you credit for trying."
            ]);
        }

        debateStage++;
        setTimeout(() => {
            if (debateStage < debateNPC.debateDialogue.length) {
                setTimeout(showDebateChallenge, 1500);
            } else {
                setTimeout(endDebate, 1500);
            }
        }, 2000);
    }

    function endDebate() {
        debateActive = false;
        if (debateScore >= 2) {
            Dialogue.start('The Skeptic', 'guard', [
                `âš”ï¸ ${debateScore}/3 challenges won. Impressive.`,
                "I... I am convinced. Raiku's value proposition is sound.",
                "You have earned my respect, and the title: RAIKU MASTER! ðŸ†",
                "The cosmos acknowledges your wisdom... *achievement unlocked*"
            ]);
            QuestTracker.addToken(5);
            Effects.startFlash('#c0fe38', 0.3, 0.002);
            Effects.startShake(8, 600);
        } else {
            Dialogue.start('The Skeptic', 'guard', [
                `âš”ï¸ ${debateScore}/3 challenges won. Not bad, but not enough.`,
                "Study more, talk to more NPCs, then return and try again!",
                "Knowledge is the key to conviction."
            ]);
        }
        debateStage = 0;
        debateNPC = null;
    }

    let bobTimer = 0;

    function loadWorld(worldId) {
        const npcs = worldNPCs[worldId] || [];
        activeNPCs = npcs.map(n => ({
            ...n,
            px: n.x * Worlds.T + 4,
            py: n.y * Worlds.T,
            speechBubble: getRandomBubble(),
            bubbleTimer: Math.random() * 5000 + 2000,
        }));
        nearestNPC = null;
    }

    function getRandomBubble() {
        const bubbles = ['Hey!', 'Psst!', '...', 'ðŸ’¬', 'âœ¨', 'Yo!', 'ðŸ‘‹', 'ðŸŽµ', '!', '?!'];
        return bubbles[Math.floor(Math.random() * bubbles.length)];
    }

    function update(dt) {
        bobTimer += dt;

        const px = Player.getCenterX();
        const py = Player.getCenterY();
        nearestNPC = null;
        let minDist = INTERACT_DIST;

        for (const npc of activeNPCs) {
            if (npc.isHidden) {
                const inCorner = (px < 100 && py > Worlds.getHeight() - 100);
                if (!inCorner) continue;
            }

            const nx = npc.px + 12;
            const ny = npc.py + 16;
            const dist = Math.hypot(px - nx, py - ny);
            if (dist < minDist) { minDist = dist; nearestNPC = npc; }
            npc.bubbleTimer -= dt;
            if (npc.bubbleTimer <= 0) {
                npc.speechBubble = getRandomBubble();
                npc.bubbleTimer = 3000 + Math.random() * 6000;
            }
        }
    }

    function render(ctx, camX, camY) {
        const bob = Math.sin(bobTimer / 400) * 2;

        for (const npc of activeNPCs) {
            if (npc.isHidden) {
                const px = Player.getCenterX();
                const py = Player.getCenterY();
                const inCorner = (px < 100 && py > Worlds.getHeight() - 100);
                if (!inCorner) continue;
            }

            const sx = Math.round(npc.px - camX);
            const sy = Math.round(npc.py - camY + bob);
            const frame = Math.floor(bobTimer / 600) % 2;
            if (npc.isHidden) {
                ctx.globalAlpha = 0.4 + Math.sin(bobTimer / 300) * 0.2;
            }

            if (npc.isCustom) {
                const sprite = SpriteGen.customNpcSprite(npc.customId, frame);
                ctx.drawImage(sprite, sx - 4, sy - 4);
            } else {
                const sprite = SpriteGen.npcSprite(npc.type, frame);
                ctx.drawImage(sprite, sx, sy);
            }

            if (npc.isHidden) ctx.globalAlpha = 1;
            ctx.fillStyle = 'rgba(0,0,0,0.6)';
            ctx.font = '7px "Press Start 2P", monospace';
            ctx.textAlign = 'center';
            const nameW = ctx.measureText(npc.name).width + 8;
            ctx.fillRect(sx + 12 - nameW / 2, sy - 14, nameW, 12);
            ctx.fillStyle = talkedTo.has(npc.id) ? '#45a049' : '#c0fe38';
            ctx.fillText(npc.name, sx + 12, sy - 5);
            const rel = getRelationship(npc.id);
            if (interactionCount[npc.id] > 0) {
                ctx.fillStyle = rel.color;
                ctx.font = '6px "Press Start 2P", monospace';
                ctx.fillText(rel.icon, sx + 12 + nameW / 2 + 6, sy - 5);
            }
            if (talkedTo.has(npc.id)) {
                ctx.fillStyle = '#45a049';
                ctx.font = '8px monospace';
                ctx.fillText('âœ“', sx + 12 + nameW / 2 - 2, sy - 5);
            }
            const pDist = Math.hypot(Player.getCenterX() - (npc.px + 12), Player.getCenterY() - (npc.py + 16));
            if (pDist < 120 && pDist > 35 && !Dialogue.isOpen()) {
                const bubbleAlpha = Math.min(1, (120 - pDist) / 60);
                ctx.globalAlpha = bubbleAlpha * (0.7 + Math.sin(bobTimer / 300 + npc.px) * 0.3);
                ctx.fillStyle = 'rgba(255,255,255,0.9)';
                const bText = npc.speechBubble;
                ctx.font = '8px "Press Start 2P", monospace';
                const bw = ctx.measureText(bText).width + 12;
                const bx = sx + 12 - bw / 2, by = sy - 30;
                ctx.beginPath(); ctx.roundRect(bx, by, bw, 16, 4); ctx.fill();
                ctx.beginPath(); ctx.moveTo(sx + 10, by + 16); ctx.lineTo(sx + 14, by + 22); ctx.lineTo(sx + 18, by + 16); ctx.fill();

                ctx.fillStyle = '#2c3e50';
                ctx.textAlign = 'center';
                ctx.fillText(bText, sx + 12, by + 12);
                ctx.globalAlpha = 1;
            }
        }
        const w = Worlds.getCurrent();
        for (const portal of w.portals) {
            const ppx = portal.x * Worlds.T - camX;
            const ppy = portal.y * Worlds.T - camY;
            const playerDist = Math.hypot(Player.getCenterX() - (portal.x * Worlds.T + 16), Player.getCenterY() - (portal.y * Worlds.T + 16));
            if (playerDist < 60) {
                ctx.drawImage(SpriteGen.portalLabel(), ppx - 24, ppy - 18);
                ctx.fillStyle = '#c0fe38';
                ctx.font = '6px "Press Start 2P", monospace';
                ctx.textAlign = 'center';
                ctx.fillText('â†’ ' + portal.label, ppx + 16, ppy - 22);
            }
        }
        if (nearestNPC && !Dialogue.isOpen()) {
            const nx = Math.round(nearestNPC.px - camX);
            const ny = Math.round(nearestNPC.py - camY + bob);
            ctx.drawImage(SpriteGen.interactIcon(), nx - 4, ny - 26);
            const rel = getRelationship(nearestNPC.id);
            ctx.fillStyle = 'rgba(0,0,0,0.6)';
            ctx.font = '5px "Press Start 2P", monospace';
            ctx.textAlign = 'center';
            const relText = rel.level;
            const rw = ctx.measureText(relText).width + 8;
            ctx.fillRect(nx + 12 - rw / 2, ny - 38, rw, 10);
            ctx.fillStyle = rel.color;
            ctx.fillText(relText, nx + 12, ny - 30);
        }
    }

    function tryInteract() {
        if (nearestNPC && !Dialogue.isOpen()) {
            if (nearestNPC.isDebateNPC && talkedTo.has(nearestNPC.id)) {
                startDebate(nearestNPC);
                return;
            }
            if (nearestNPC.isQuizNPC && talkedTo.has(nearestNPC.id)) {
                Quiz.start();
                return;
            }
            interactionCount[nearestNPC.id] = (interactionCount[nearestNPC.id] || 0) + 1;
            const hasVisited = talkedTo.has(nearestNPC.id);
            let dialogueToUse;

            if (isMidnight() && hasVisited) {
                dialogueToUse = [midnightDialogues[Math.floor(Math.random() * midnightDialogues.length)]];
            } else if (hasVisited) {
                const rel = getRelationship(nearestNPC.id);
                if (rel.level === 'Ally' && nearestNPC.allyDialogue) {
                    dialogueToUse = nearestNPC.allyDialogue;
                } else if (rel.level === 'Friend' && nearestNPC.friendDialogue) {
                    dialogueToUse = nearestNPC.friendDialogue;
                } else if (nearestNPC.returnDialogue) {
                    dialogueToUse = nearestNPC.returnDialogue;
                } else {
                    dialogueToUse = nearestNPC.dialogue;
                }
            } else {
                dialogueToUse = nearestNPC.dialogue;
            }
            if (!hasVisited) {
                talkedTo.add(nearestNPC.id);
                Journal.addEntry(nearestNPC.name, nearestNPC.dialogue, Worlds.getCurrent().name);
                Effects.startFlash('#c0fe38', 0.15, 0.003);
            }

            Dialogue.start(nearestNPC.name, nearestNPC.type, dialogueToUse, nearestNPC.isCustom, nearestNPC.customId);
            Audio.playDialogueBlip();
        }
    }

    function initInput() {
        window.addEventListener('keydown', e => {
            if (debateActive && (e.key === '1' || e.key === '2' || e.key === '3')) {
                handleDebateChoice(parseInt(e.key) - 1);
                return;
            }

            if ((e.key === 'e' || e.key === 'E') && !Dialogue.isOpen()
                && !Journal.getOpen() && !WorldMap.getOpen() && !Quiz.isActive()) {
                tryInteract();
            }
        });
    }
    function allNPCsTalkedTo() {
        const mainWorldIds = ['forest', 'city', 'lake', 'karaoke'];
        for (const wId of mainWorldIds) {
            const npcs = worldNPCs[wId] || [];
            for (const npc of npcs) {
                if (npc.isHidden) continue; // Don't count hidden NPCs
                if (!talkedTo.has(npc.id)) return false;
            }
        }
        return true;
    }
    function exportState() {
        return {
            talkedTo: Array.from(talkedTo),
            interactionCount: { ...interactionCount },
        };
    }
    function importState(state) {
        if (!state) return;
        if (Array.isArray(state)) {
            talkedTo = new Set(state);
        } else {
            talkedTo = new Set(state.talkedTo || []);
            interactionCount = state.interactionCount || {};
        }
    }

    return {
        loadWorld, update, render, tryInteract, initInput,
        activeNPCs: () => activeNPCs, talkedTo: () => talkedTo,
        allNPCsTalkedTo, debateActive: () => debateActive,
        getRelationship, exportState, importState,
    };
})();

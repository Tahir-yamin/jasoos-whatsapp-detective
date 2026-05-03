/**
 * JASOOS: THE WHATSAPP DETECTIVE - INDUSTRIAL STATE ENGINE (FIA v2.0)
 * ==========================================================================
 * Standard Global Scope (No ES Modules for max compatibility)
 */

const JasoosEngine = {
    // Investigative State
    state: {
        intelQuotient: 0,
        stability: 3,
        clearanceLevel: 1,
        currentCase: null,
        isProcessing: false,
        language: 'en',
        difficulty: 'easy'
    },

    // UI Mapping
    ui: {
        screens: {
            setup: document.getElementById('setup-screen'),
            game: document.getElementById('game-screen'),
            gameover: document.getElementById('gameover-screen')
        },
        values: {
            iq: document.getElementById('xp-val'),
            stability: document.getElementById('stability-indicator'),
            clearance: document.getElementById('rank-val'),
            xpFill: document.getElementById('xp-fill'),
            chat: document.getElementById('chat-container'),
            ticker: document.getElementById('ticker-log')
        },
        controls: {
            start: document.getElementById('btn-start'),
            restart: document.getElementById('btn-restart'),
            scam: document.getElementById('btn-verdict-scam'),
            legit: document.getElementById('btn-verdict-legit'),
            lang: document.getElementById('lang-toggle')
        }
    },

    /**
     * INITIALIZE CORE ENGINE
     */
    init: function() {
        console.log("[FIA_ENGINE] Initializing Forensic Suite...");
        this.bindEvents();
        this.updateUI();
    },

    bindEvents: function() {
        this.ui.controls.start.onclick = () => this.startInvestigation();
        this.ui.controls.restart.onclick = () => location.reload();
        this.ui.controls.scam.onclick = () => this.submitVerdict(true);
        this.ui.controls.legit.onclick = () => this.submitVerdict(false);
        this.ui.controls.lang.onclick = () => this.toggleLanguage();

        // Difficulty Selection
        document.querySelectorAll('.tier-btn').forEach(btn => {
            btn.onclick = (e) => {
                document.querySelectorAll('.tier-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.state.difficulty = btn.dataset.diff;
            };
        });

        // Analysis Tools
        document.querySelectorAll('.tool-btn').forEach(btn => {
            btn.onclick = () => this.runAnalysisTool(btn.dataset.tool);
        });
    },

    runAnalysisTool: function(tool) {
        if (this.state.isProcessing) return;
        
        const log = document.getElementById('verdict-list');
        const entry = document.createElement('div');
        entry.style.marginBottom = '8px';
        entry.style.color = 'var(--accent-blue)';
        
        const caseData = this.state.currentCase;
        if (!caseData) return;

        let result = "";
        let urduResult = "";
        
        if (tool === 'trace') {
            result = "IP TRACE: " + (caseData.isScam ? "Suspicious Proxy Detected" : "Local Origin Verified");
            urduResult = "آئی پی ٹریس: " + (caseData.isScam ? "مشکوک پراکسی" : "مقامی کنکشن");
        } else if (tool === 'links') {
            result = "METADATA: " + (caseData.isScam ? "Hidden phishing links found" : "No malicious payloads");
            urduResult = "میٹا ڈیٹا: " + (caseData.isScam ? "خفیہ فشنگ لنکس" : "کوئی نقصان دہ لنک نہیں");
        } else if (tool === 'logic') {
            result = "SEMANTIC: " + (caseData.isScam ? "High urgency/threat detected" : "Normal conversational tone");
            urduResult = "الفاظ: " + (caseData.isScam ? "دباؤ والے الفاظ کا استعمال" : "عام گفتگو");
        }
        
        entry.textContent = `> ${this.state.language === 'en' ? result : urduResult}`;
        log.appendChild(entry);
        log.scrollTop = log.scrollHeight;
        
        if (typeof JasoosAudio !== 'undefined') {
            JasoosAudio.playCue('scan');
            if (this.state.language === 'ur') {
                JasoosAudio.speak("تجزیہ کیا جا رہا ہے۔", 'ur');
            }
        }
    },

    /**
     * INVESTIGATION LIFECYCLE
     */
    startInvestigation: function() {
        console.log("[FIA_ENGINE] Authorization Granted. Starting...");
        this.showScreen('game');
        this.loadNewCase();
        
        // Voice Engine Unblocker
        if (typeof JasoosAudio !== 'undefined') {
            JasoosAudio.unblock();
        }
    },

    loadNewCase: function() {
        this.state.isProcessing = false;
        
        // Kill stray audio from previous round
        if (typeof JasoosAudio !== 'undefined') {
            JasoosAudio.stop();
        }

        // Initialize seen cases array if it doesn't exist
        if (!this.state.seenCases) {
            this.state.seenCases = [];
        }

        // Pull ALL cases from Scenarios (ignore difficulty to give maximum variety, or combine them)
        const allScenarios = [
            ...(JasoosScenarios.easy || []),
            ...(JasoosScenarios.medium || []),
            ...(JasoosScenarios.hard || [])
        ];
        
        // Filter out seen cases
        let availableScenarios = allScenarios.filter(s => !this.state.seenCases.includes(s.id));
        
        // If we've seen all of them, reset the history
        if (availableScenarios.length === 0) {
            this.state.seenCases = [];
            availableScenarios = allScenarios;
        }
        
        this.state.currentCase = availableScenarios[Math.floor(Math.random() * availableScenarios.length)];
        this.state.seenCases.push(this.state.currentCase.id);
        
        this.renderChat();
        this.logMessage(`SIGNAL_LOCKED: CASE_${Math.floor(Math.random()*10000)}`);
    },

    renderChat: function() {
        this.ui.values.chat.innerHTML = '';
        const caseData = this.state.currentCase;
        const messages = this.state.language === 'en' ? caseData.messages : caseData.messagesUrdu;

        messages.forEach((m, index) => {
            setTimeout(() => {
                const div = document.createElement('div');
                div.className = `msg msg-${m.sender === 'scammer' ? 'in' : 'out'}`;
                div.textContent = m.text;
                this.ui.values.chat.appendChild(div);
                this.ui.values.chat.scrollTop = this.ui.values.chat.scrollHeight;
            }, index * 800);
        });
    },

    submitVerdict: function(isScamReported) {
        if (this.state.isProcessing) return;
        this.state.isProcessing = true;

        const isCorrect = isScamReported === this.state.currentCase.isScam;
        this.processVerdictResult(isCorrect);
    },

    processVerdictResult: function(isCorrect) {
        if (isCorrect) {
            this.state.intelQuotient += 100;
            this.logMessage("FORENSIC_MATCH: POSITIVE. INTEL_ACQUIRED.");
            this.showFeedback(true);
        } else {
            this.state.stability -= 1;
            this.logMessage("FORENSIC_MATCH: NEGATIVE. SYSTEM_COMPROMISED.");
            this.showFeedback(false);
        }

        this.updateUI();

        if (this.state.stability <= 0) {
            setTimeout(() => this.showScreen('gameover'), 2000);
        } else {
            setTimeout(() => {
                this.hideFeedback();
                this.loadNewCase();
            }, 3500); // Reduced from 6500 to 3500 to prevent feeling stuck
        }
    },

    /**
     * UI UPDATES
     */
    updateUI: function() {
        // Update Values
        this.ui.values.iq.textContent = this.state.intelQuotient.toString().padStart(4, '0');
        this.ui.values.clearance.textContent = `LEVEL_${Math.floor(this.state.intelQuotient / 500) + 1}`.padStart(8, '0');
        
        // Progress Bar
        const progress = (this.state.intelQuotient % 500) / 5;
        this.ui.values.xpFill.style.width = `${progress}%`;

        // Stability Segments
        const segments = this.ui.values.stability.querySelectorAll('.stab-segment');
        segments.forEach((s, i) => {
            s.className = 'stab-segment';
            if (i < this.state.stability) {
                s.classList.add('active');
            } else {
                s.classList.add('danger');
            }
        });
    },

    showScreen: function(screenId) {
        Object.values(this.ui.screens).forEach(s => s.classList.remove('active'));
        this.ui.screens[screenId].classList.add('active');
    },

    showFeedback: function(isCorrect) {
        const overlay = document.getElementById('feedback-overlay');
        const visual = document.getElementById('feedback-visual');
        const text = document.getElementById('feedback-text');
        
        // INITIAL SCANNING STATE
        overlay.classList.add('active');
        text.textContent = "RUNNING FORENSIC ANALYSIS...";
        text.style.color = 'var(--accent-blue)';
        visual.innerHTML = '<div class="scanning-loader">SCANNING_SIGNAL...</div>';
        
        if (typeof JasoosAudio !== 'undefined') {
            JasoosAudio.playCue('scan');
        }

        // DELAYED RESULT (Extreme Fun Phase)
        setTimeout(() => {
            const asset = isCorrect ? JasoosAssets.getSuccess() : JasoosAssets.getFailure();
            const msg = isCorrect ? 
                (this.state.language === 'en' ? "VERIFICATION SUCCESSFUL!" : "تصدیق کامیاب!") : 
                (this.state.language === 'en' ? "SYSTEM COMPROMISED!" : "نظام متاثر ہو گیا!");

            const fallback = isCorrect ? JasoosAssets.forensics.success : JasoosAssets.forensics.failure;
            visual.innerHTML = `<img src="${asset}" onerror="this.src='${fallback}'" alt="RESULT">`;
            text.textContent = msg;
            text.style.color = isCorrect ? 'var(--accent-green)' : 'var(--accent-red)';
            
            // Dynamic Ticker
            const funLogs = isCorrect ? 
                ["BOOM! SCAMMER REJECTED.", "INTEL_IQ: OVER 9000!", "PIKACHU APPROVES.", "HACKERMAN STATUS: ACTIVE"] :
                ["OOF! DATA LEAKED.", "FACEPALM EMISSION DETECTED.", "SYSTEM_STABILITY: PANIC", "SCAMMER IS LAUGHING."];
            this.logMessage(funLogs[Math.floor(Math.random() * funLogs.length)]);

            // Play Verdict Audio
            if (typeof JasoosAudio !== 'undefined') {
                JasoosAudio.playVerdict(isCorrect, this.state.language);
            }
        }, 1200);
    },

    hideFeedback: function() {
        document.getElementById('feedback-overlay').classList.remove('active');
    },

    logMessage: function(msg) {
        this.ui.values.ticker.textContent = msg;
    },

    toggleLanguage: function() {
        this.state.language = this.state.language === 'en' ? 'ur' : 'en';
        document.body.className = this.state.language === 'ur' ? 'industrial-mode urdu-mode' : 'industrial-mode';
        this.ui.controls.lang.textContent = this.state.language === 'en' ? 'اردو' : 'ENGLISH';
        
        // Update Static Labels
        if (typeof UrduI18n !== 'undefined') {
            UrduI18n.apply(this.state.language);
        }

        // Re-render chat if active
        if (this.state.currentCase) {
            this.renderChat();
        }
    }
};

// Start Engine
document.addEventListener('DOMContentLoaded', () => JasoosEngine.init());

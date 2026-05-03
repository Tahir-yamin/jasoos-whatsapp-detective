/**
 * JASOOS: BILINGUAL FORENSIC DICTIONARY (FIA v2.0)
 * ==========================================================================
 * Professional, bureaucratic terminology for Cyber-Intelligence.
 */

const UrduI18n = {
    translations: {
        en: {
            "ui-welcome": "SYSTEM AUTHORIZATION",
            "ui-desc": "IDENTIFY DIGITAL FRAUD. EXECUTE FORENSIC VERIFICATION PROTOCOLS.",
            "ui-rank-label": "CLEARANCE_LEVEL",
            "ui-lives-label": "SYSTEM_STABILITY",
            "ui-xp-label": "INTEL_QUOTIENT",
            "ui-verdict-scam": "CONFIRM_SCAM",
            "ui-verdict-legit": "VERIFY_REAL",
            "ui-toolkit-title": "ANALYSIS_SUITE",
            "ui-evidence-title": "FORENSIC_LOG",
            "ui-gameover": "SYSTEM LOCKDOWN",
            "btn-start": "AUTHORIZE INTERFACE",
            "btn-restart": "RE-AUTHORIZE",
            "timer-label": "SIGNAL_TTL"
        },
        ur: {
            "ui-welcome": "نظام کی اجازت",
            "ui-desc": "ڈیجیٹل دھوکہ دہی کی شناخت کریں۔ فرانزک تصدیقی پروٹوکول پر عمل کریں۔",
            "ui-rank-label": "کلیئرنس لیول",
            "ui-lives-label": "سسٹم کا استحکام",
            "ui-xp-label": "خفیہ معلومات کا حصہ",
            "ui-verdict-scam": "دھوکہ دہی کی تصدیق کریں",
            "ui-verdict-legit": "اصل ہونے کی تصدیق کریں",
            "ui-toolkit-title": "تجزیہ کٹ",
            "ui-evidence-title": "فرانزک لاگ",
            "ui-gameover": "سسٹم لاک ڈاؤن",
            "btn-start": "انٹرفیس کی اجازت دیں",
            "btn-restart": "دوبارہ اجازت دیں",
            "timer-label": "سگنل کا وقت"
        }
    },

    apply: function(lang) {
        const dictionary = this.translations[lang];
        for (const [id, text] of Object.entries(dictionary)) {
            const el = document.getElementById(id);
            if (el) el.textContent = text;
        }
        
        // Update Start/Restart buttons specifically if needed
        const startBtn = document.getElementById('btn-start');
        if (startBtn) startBtn.textContent = dictionary["btn-start"];
        
        const restartBtn = document.getElementById('btn-restart');
        if (restartBtn) restartBtn.textContent = dictionary["btn-restart"];
    }
};

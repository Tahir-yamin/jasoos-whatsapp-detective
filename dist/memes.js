/**
 * Jasoos Asset Registry
 * Stabilized collection of 'Extreme Fun' forensic assets.
 * Version: 2.2 (Local First)
 */

const JasoosAssets = {
    // Forensic Fallbacks (Low Res / Placeholders)
    forensics: {
        success: 'success_hq.png',
        failure: 'fail_hq.png'
    },

    // 'Extreme Fun' Iconic Memes (High Impact)
    fun: {
        success: [
            'success_kid.gif',
            'leo_toast.gif',
            'minions_happy.gif',
            'success1.gif',
            'success2.gif',
            "tenor_success_10.gif", "tenor_success_11.gif", "tenor_success_12.gif", "tenor_success_13.gif", "tenor_success_14.gif", "tenor_success_15.gif", "tenor_success_16.gif", "tenor_success_17.gif", "tenor_success_18.gif", "tenor_success_19.gif", "tenor_success_20.gif", "tenor_success_21.gif", "tenor_success_22.gif", "tenor_success_23.gif", "tenor_success_24.gif", "tenor_success_25.gif", "tenor_success_26.gif", "tenor_success_27.gif", "tenor_success_28.gif", "tenor_success_29.gif"
        ],
        failure: [
            'facepalm.gif',
            'steve_harvey.gif',
            'pikachu_shocked.gif',
            'fail_cat.gif',
            'disappointed_fan.gif',
            'fail1.gif',
            'fail2.gif',
            "tenor_failure_10.gif", "tenor_failure_11.gif", "tenor_failure_12.gif", "tenor_failure_13.gif", "tenor_failure_14.gif", "tenor_failure_15.gif", "tenor_failure_16.gif", "tenor_failure_17.gif", "tenor_failure_18.gif", "tenor_failure_19.gif", "tenor_failure_20.gif", "tenor_failure_21.gif", "tenor_failure_22.gif", "tenor_failure_23.gif", "tenor_failure_24.gif", "tenor_failure_25.gif", "tenor_failure_26.gif", "tenor_failure_27.gif", "tenor_failure_28.gif", "tenor_failure_29.gif"
        ]
    },

    getSuccess: function() {
        return this.fun.success[Math.floor(Math.random() * this.fun.success.length)];
    },

    getFailure: function() {
        return this.fun.failure[Math.floor(Math.random() * this.fun.failure.length)];
    }
};

if (typeof module !== 'undefined') {
    module.exports = JasoosAssets;
}

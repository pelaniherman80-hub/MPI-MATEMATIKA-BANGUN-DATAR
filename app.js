/* ==========================================================================
   Dunia Bangun Datar - Main Orchestrator (app.js)
   Manages Simple SPA Router, Synthesized Audio, and Shared State
   ========================================================================== */

// 1. SOUND SYNTHESIZER (Web Audio API)
// Provides error-free interactive sound effects without external MP3 files.
class EducationalSoundSynth {
    constructor() {
        this.ctx = null;
        this.enabled = true;
    }

    initContext() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    toggle() {
        this.enabled = !this.enabled;
        return this.enabled;
    }

    playTone(frequency, type, duration, startTimeOffset = 0) {
        if (!this.enabled) return;
        this.initContext();

        const osc = this.ctx.createOscillator();
        const gainNode = this.ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(frequency, this.ctx.currentTime + startTimeOffset);

        gainNode.gain.setValueAtTime(0.15, this.ctx.currentTime + startTimeOffset);
        // Exponential decay
        gainNode.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + startTimeOffset + duration);

        osc.connect(gainNode);
        gainNode.connect(this.ctx.destination);

        osc.start(this.ctx.currentTime + startTimeOffset);
        osc.stop(this.ctx.currentTime + startTimeOffset + duration);
    }

    // Effect: Short pop sound for buttons
    playClick() {
        this.playTone(330, 'triangle', 0.1);
    }

    // Effect: Cheery ascending major chord for correct answers
    playCorrect() {
        this.playTone(523.25, 'sine', 0.15, 0);      // C5
        this.playTone(659.25, 'sine', 0.15, 0.08);   // E5
        this.playTone(783.99, 'sine', 0.3, 0.16);    // G5
    }

    // Effect: Sad/flat buzzer tone for wrong answers
    playWrong() {
        this.playTone(180, 'sawtooth', 0.3);
    }

    // Effect: Sweet fanfare melody for completing a level or quiz
    playFanfare() {
        const notes = [261.63, 329.63, 392.00, 523.25, 392.00, 523.25]; // C4, E4, G4, C5, G4, C5
        const durations = [0.15, 0.15, 0.15, 0.2, 0.15, 0.4];
        let time = 0;
        notes.forEach((freq, idx) => {
            this.playTone(freq, 'sine', durations[idx], time);
            time += durations[idx] * 0.8;
        });
    }
}

// Instantiate Sound globally so other scripts can access it
const Sound = new EducationalSoundSynth();

// 2. SPA ROUTER & NAVIGATION
document.addEventListener('DOMContentLoaded', () => {
    // Select elements
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.page-section');
    const btnSoundToggle = document.getElementById('btn-sound-toggle');
    const btnLogoHome = document.getElementById('btn-logo-home');
    
    // Quick CTA navigation on home screen
    const btnStartLearning = document.getElementById('btn-start-learning');
    const btnStartPlaying = document.getElementById('btn-start-playing');
    const featureCards = document.querySelectorAll('.feature-card');

    // Page Switching Logic
    function navigateToPage(targetPageId) {
        // Play click sound
        Sound.playClick();

        // Update active class on nav buttons
        navButtons.forEach(btn => {
            if (btn.getAttribute('data-target') === targetPageId) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Toggle active section
        sections.forEach(section => {
            const sectionId = section.getAttribute('id');
            if (sectionId === `page-${targetPageId}`) {
                section.classList.add('active');
            } else {
                section.classList.remove('active');
            }
        });

        // Trigger context-specific inits if necessary
        if (targetPageId === 'learn') {
            if (window.learningModule) {
                window.learningModule.refresh();
            }
        } else if (targetPageId === 'play') {
            if (window.gamesModule) {
                window.gamesModule.resetToMenu();
            }
        } else if (targetPageId === 'quiz') {
            if (window.quizModule) {
                window.quizModule.resetToLobby();
            }
        }
    }

    // Bind Navigation Buttons
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-target');
            navigateToPage(target);
        });
    });

    // Bind logo click to return to home
    btnLogoHome.addEventListener('click', () => {
        navigateToPage('home');
    });

    // Bind Hero CTAs
    btnStartLearning.addEventListener('click', () => {
        navigateToPage('learn');
    });

    btnStartPlaying.addEventListener('click', () => {
        navigateToPage('play');
    });

    // Bind Feature Quick Cards
    featureCards.forEach(card => {
        card.addEventListener('click', () => {
            const target = card.getAttribute('data-target');
            navigateToPage(target);
        });
    });

    // Sound Toggle Handler
    btnSoundToggle.addEventListener('click', () => {
        const isSoundOn = Sound.toggle();
        if (isSoundOn) {
            btnSoundToggle.innerText = '🔊';
            btnSoundToggle.classList.remove('muted');
            Sound.playClick();
        } else {
            btnSoundToggle.innerText = '🔇';
            btnSoundToggle.classList.add('muted');
        }
    });

    // Simple bot welcome message interaction
    const mascotSvg = document.getElementById('mascot-svg');
    const mascotSpeech = document.getElementById('mascot-speech');
    const botWelcomes = [
        "Hai! Aku <strong>Boni</strong>. Siap menjelajah bangun datar hari ini?",
        "Di Pojok Belajar, kamu bisa menggeser ukuran bentuk sesukamu lho!",
        "Cobalah bermain game Detektif Bangun Datar. Sangat seru!",
        "Bisakah kamu dapat nilai 100 di Kuis? Aku menunggumu!",
        "Matematika itu seru, layaknya menyusun puzzle bangun datar!"
    ];

    mascotSvg.addEventListener('click', () => {
        Sound.playClick();
        const randIdx = Math.floor(Math.random() * botWelcomes.length);
        mascotSpeech.innerHTML = botWelcomes[randIdx];
        
        // Brief bounce animation on click
        mascotSvg.classList.remove('floating-animation');
        mascotSvg.style.animation = 'none';
        mascotSvg.offsetHeight; // trigger reflow
        mascotSvg.style.animation = 'bounceWiggle 0.5s ease-out';
        
        setTimeout(() => {
            mascotSvg.style.animation = '';
            mascotSvg.classList.add('floating-animation');
        }, 500);
    });
});

// Dynamic keyframe injecting for mascot bounce wiggle
const styleSheet = document.createElement("style");
styleSheet.innerText = `
@keyframes bounceWiggle {
    0%, 100% { transform: translateY(0) scale(1); }
    30% { transform: translateY(-20px) scale(0.9) rotate(-5deg); }
    70% { transform: translateY(-5px) scale(1.05) rotate(5deg); }
}
`;
document.head.appendChild(styleSheet);

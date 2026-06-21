/* ==========================================================================
   Dunia Bangun Datar - Quiz Module Script (quiz.js)
   Manages Questions, Scoring, Mascot Reactions, and Canvas Certificate
   ========================================================================== */

class EducationalQuiz {
    constructor() {
        this.questions = [
            {
                text: "Bangun datar yang memiliki 4 sisi sama panjang dan 4 sudut siku-siku (90°) adalah...",
                choices: ["Persegi", "Persegi Panjang", "Trapesium", "Jajar Genjang"],
                correct: 0,
                svg: `<rect x="25" y="25" width="150" height="150" fill="rgba(77, 150, 255, 0.1)" stroke="#4D96FF" stroke-width="4" rx="4" />`
            },
            {
                text: "Boni mempunyai penggaris berbentuk segitiga siku-siku. Berapakah jumlah sudut siku-siku pada penggaris tersebut?",
                choices: ["3 sudut", "2 sudut", "1 sudut", "Tidak ada"],
                correct: 2,
                svg: `<polygon points="30,170 170,170 30,30" fill="rgba(255, 142, 158, 0.1)" stroke="#FF8E9E" stroke-width="4" />`
            },
            {
                text: "Sebuah papan tulis berbentuk persegi panjang memiliki panjang 10 cm dan lebar 6 cm. Berapakah keliling papan tulis tersebut?",
                choices: ["16 cm", "32 cm", "60 cm", "30 cm"],
                correct: 1,
                svg: `<rect x="15" y="45" width="170" height="110" fill="rgba(107, 203, 119, 0.1)" stroke="#6BCB77" stroke-width="4" rx="4" />`
            },
            {
                text: "Manakah rumus yang tepat untuk mencari Luas dari sebuah lingkaran?",
                choices: ["L = s × s", "L = a × t", "L = π × r²", "L = 2 × π × r"],
                correct: 2,
                svg: `<circle cx="100" cy="100" r="75" fill="rgba(255, 217, 61, 0.1)" stroke="#FFD93D" stroke-width="4" />`
            },
            {
                text: "Jika sebuah ubin berbentuk persegi memiliki panjang sisi 12 cm, berapakah Luas ubin tersebut?",
                choices: ["24 cm²", "48 cm²", "144 cm²", "96 cm²"],
                correct: 2,
                svg: `<rect x="35" y="35" width="130" height="130" fill="rgba(77, 150, 255, 0.1)" stroke="#4D96FF" stroke-width="4" rx="4" />
                      <line x1="35" y1="100" x2="165" y2="100" stroke="#4D96FF" stroke-width="1.5" stroke-dasharray="4,4" />
                      <text x="100" y="125" fill="#2E3A59" font-family="Fredoka" font-size="12px" font-weight="bold" text-anchor="middle">s = 12 cm</text>`
            },
            {
                text: "Bangun datar yang memiliki sepasang sisi sejajar yang tidak sama panjang adalah...",
                choices: ["Jajar Genjang", "Trapesium", "Persegi Panjang", "Segitiga"],
                correct: 1,
                svg: `<polygon points="40,160 160,160 130,40 70,40" fill="rgba(255, 142, 158, 0.1)" stroke="#FF8E9E" stroke-width="4" />`
            },
            {
                text: "Budi mengukur diameter koin logam dan menemukan panjangnya 14 cm (jari-jari r = 7 cm). Berapakah keliling koin tersebut? (Petunjuk: K = 2 × 22/7 × r)",
                choices: ["22 cm", "44 cm", "88 cm", "154 cm²"],
                correct: 1,
                svg: `<circle cx="100" cy="100" r="70" fill="rgba(255, 217, 61, 0.1)" stroke="#FFD93D" stroke-width="4" />
                      <line x1="30" y1="100" x2="170" y2="100" stroke="#FF5E7E" stroke-width="2" />
                      <text x="100" y="90" fill="#2E3A59" font-family="Fredoka" font-size="12px" font-weight="bold" text-anchor="middle">d = 14 cm</text>`
            },
            {
                text: "Sebuah jajar genjang memiliki panjang alas 8 cm dan tinggi 5 cm. Berapakah Luas jajar genjang tersebut?",
                choices: ["40 cm²", "26 cm²", "13 cm²", "20 cm²"],
                correct: 0,
                svg: `<polygon points="30,150 140,150 170,50 60,50" fill="rgba(107, 203, 119, 0.1)" stroke="#6BCB77" stroke-width="4" />
                      <line x1="60" y1="50" x2="60" y2="150" stroke="#FF5E7E" stroke-width="2" stroke-dasharray="3,3" />`
            },
            {
                text: "Berapakah jumlah sudut jika kita menjumlahkan seluruh sudut di dalam sebuah segitiga?",
                choices: ["90°", "180°", "360°", "Keadaan sudut acak"],
                correct: 1,
                svg: `<polygon points="20,160 180,160 100,40" fill="rgba(77, 150, 255, 0.1)" stroke="#4D96FF" stroke-width="4" />`
            },
            {
                text: "Bangun datar yang sisi-sisi berhadapannya sejajar, sama panjang, tetapi tidak memiliki sudut siku-siku adalah...",
                choices: ["Persegi", "Persegi Panjang", "Jajar Genjang", "Trapesium"],
                correct: 2,
                svg: `<polygon points="30,150 140,150 170,50 60,50" fill="rgba(255, 217, 61, 0.1)" stroke="#FFD93D" stroke-width="4" />`
            }
        ];

        this.currentQuestions = [];
        this.currentIndex = 0;
        this.score = 0;
        this.correctCount = 0;
        this.wrongCount = 0;
        this.hasAnswered = false;

        this.init();
    }

    init() {
        document.getElementById('btn-start-quiz-play').addEventListener('click', () => this.startQuiz());
        document.getElementById('btn-next-question').addEventListener('click', () => this.nextQuestion());
        document.getElementById('btn-restart-quiz').addEventListener('click', () => this.startQuiz());
        document.getElementById('btn-result-home').addEventListener('click', () => {
            Sound.playClick();
            document.querySelector('.nav-btn[data-target="home"]').click();
        });
        
        document.getElementById('btn-generate-certificate').addEventListener('click', () => this.generateCertificate());
        document.getElementById('btn-download-certificate').addEventListener('click', () => this.downloadCertificate());
        document.getElementById('btn-print-certificate').addEventListener('click', () => this.printCertificate());
        document.getElementById('btn-cert-back-quiz').addEventListener('click', () => {
            Sound.playClick();
            document.getElementById('quiz-cert-screen').classList.add('hidden');
            document.getElementById('quiz-result-screen').classList.remove('hidden');
        });
    }

    resetToLobby() {
        document.getElementById('quiz-lobby').classList.remove('hidden');
        document.getElementById('quiz-play-screen').classList.add('hidden');
        document.getElementById('quiz-result-screen').classList.add('hidden');
        document.getElementById('quiz-cert-screen').classList.add('hidden');
    }

    startQuiz() {
        Sound.playClick();
        document.getElementById('quiz-lobby').classList.add('hidden');
        document.getElementById('quiz-result-screen').classList.add('hidden');
        document.getElementById('quiz-play-screen').classList.remove('hidden');

        // Shuffle questions
        this.currentQuestions = [...this.questions].sort(() => Math.random() - 0.5);
        this.currentIndex = 0;
        this.score = 0;
        this.correctCount = 0;
        this.wrongCount = 0;
        this.hasAnswered = false;

        document.getElementById('quiz-current-score').innerText = '0';
        this.loadQuestion();
    }

    loadQuestion() {
        this.hasAnswered = false;
        document.getElementById('btn-next-question').classList.add('hidden');
        
        const q = this.currentQuestions[this.currentIndex];

        // Progress indicators
        const total = this.currentQuestions.length;
        document.getElementById('quiz-current-num').innerText = this.currentIndex + 1;
        document.getElementById('quiz-total-num').innerText = total;
        
        const progressPercentage = ((this.currentIndex + 1) / total) * 100;
        document.getElementById('quiz-progress-fill').style.width = `${progressPercentage}%`;

        // Text
        document.getElementById('quiz-question-text').innerText = q.text;

        // Render dynamic SVG
        const mediaContainer = document.getElementById('quiz-media-container');
        mediaContainer.innerHTML = '';
        if (q.svg) {
            const svgWrapper = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            svgWrapper.setAttribute('viewBox', '0 0 200 200');
            svgWrapper.innerHTML = q.svg;
            mediaContainer.appendChild(svgWrapper);
            mediaContainer.classList.remove('hidden');
        } else {
            mediaContainer.classList.add('hidden');
        }

        // Mascot Default Reaction
        this.updateMascotSpeech('🤖❓', 'Pikirkan baik-baik ya, kamu pasti bisa menjawabnya!');

        // Choices
        const choicesContainer = document.getElementById('quiz-choices-container');
        choicesContainer.innerHTML = '';
        
        q.choices.forEach((choice, idx) => {
            const btn = document.createElement('button');
            btn.className = 'choice-btn';
            btn.innerHTML = `
                <span class="choice-letter" style="background:var(--bg-light); border-radius:50%; width:30px; height:30px; display:inline-flex; justify-content:center; align-items:center; font-weight:bold; color:var(--primary); margin-right:10px;">
                    ${String.fromCharCode(65 + idx)}
                </span>
                <span class="choice-text">${choice}</span>
            `;
            btn.addEventListener('click', () => this.handleAnswer(idx, btn));
            choicesContainer.appendChild(btn);
        });
    }

    handleAnswer(choiceIndex, clickedBtn) {
        if (this.hasAnswered) return;
        this.hasAnswered = true;

        const q = this.currentQuestions[this.currentIndex];
        const buttons = document.querySelectorAll('.choice-btn');

        // Disable all buttons
        buttons.forEach(btn => btn.disabled = true);

        if (choiceIndex === q.correct) {
            // Correct!
            clickedBtn.classList.add('correct');
            this.score += 10;
            this.correctCount++;
            document.getElementById('quiz-current-score').innerText = this.score;
            
            Sound.playCorrect();
            this.updateMascotSpeech('🤖✨', 'Luar biasa! Jawabanmu TEPAT sekali!');
        } else {
            // Wrong!
            clickedBtn.classList.add('wrong');
            this.wrongCount++;
            
            // Highlight correct one
            buttons[q.correct].classList.add('correct');

            Sound.playWrong();
            this.updateMascotSpeech('🤖💪', `Kurang tepat. Jawaban benar adalah ${String.fromCharCode(65 + q.correct)}. Tetap semangat!`);
        }

        // Show Next Button
        document.getElementById('btn-next-question').classList.remove('hidden');
    }

    updateMascotSpeech(avatar, text) {
        document.getElementById('quiz-mascot-avatar').innerText = avatar;
        document.getElementById('quiz-mascot-speech').innerText = text;
    }

    nextQuestion() {
        Sound.playClick();
        this.currentIndex++;
        if (this.currentIndex < this.currentQuestions.length) {
            this.loadQuestion();
        } else {
            this.showResults();
        }
    }

    showResults() {
        document.getElementById('quiz-play-screen').classList.add('hidden');
        document.getElementById('quiz-result-screen').classList.remove('hidden');

        document.getElementById('result-score-val').innerText = this.score;
        document.getElementById('result-correct-count').innerText = this.correctCount;
        document.getElementById('result-wrong-count').innerText = this.wrongCount;

        const passed = this.score >= 70;

        const resultEmoji = document.getElementById('result-emoji');
        const resultTitle = document.getElementById('result-title');
        const resultDesc = document.getElementById('result-desc');

        if (passed) {
            Sound.playFanfare();
            resultEmoji.innerText = '🏆';
            resultTitle.innerText = 'Selamat! Kamu Lulus!';
            resultDesc.innerText = 'Kamu memperoleh nilai yang bagus dan sah mendapatkan gelar Detektif Bangun Datar!';
            
            document.getElementById('claim-cert-section').classList.remove('hidden');
            document.getElementById('claim-failed-section').classList.add('hidden');
            
            // Focus name input
            document.getElementById('student-name-input').value = '';
        } else {
            Sound.playWrong();
            resultEmoji.innerText = '💡';
            resultTitle.innerText = 'Ayo Coba Lagi!';
            resultDesc.innerText = 'Belajar lagi di Pojok Belajar dan ulangi kuis untuk mendapatkan skor minimal 70 ya!';
            
            document.getElementById('claim-cert-section').classList.add('hidden');
            document.getElementById('claim-failed-section').classList.remove('hidden');
        }
    }

    /* ==========================================================================
       CANVAS CERTIFICATE RENDERER
       ========================================================================== */
    generateCertificate() {
        Sound.playClick();
        const nameInput = document.getElementById('student-name-input').value.trim();
        const name = nameInput || 'Siswa Berprestasi';

        document.getElementById('quiz-result-screen').classList.add('hidden');
        document.getElementById('quiz-cert-screen').classList.remove('hidden');

        const canvas = document.getElementById('certificate-canvas');
        const ctx = canvas.getContext('2d');

        // Design layout variables
        const w = canvas.width;
        const h = canvas.height;

        // 1. Background Fill (Soft cream/white)
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);

        // Decorative background border (Double thin border)
        ctx.strokeStyle = '#4D96FF';
        ctx.lineWidth = 15;
        ctx.strokeRect(15, 15, w - 30, h - 30);

        ctx.strokeStyle = '#FFD93D';
        ctx.lineWidth = 4;
        ctx.strokeRect(28, 28, w - 56, h - 56);

        // Background Watermark elements (Geometric shapes outlines)
        ctx.strokeStyle = 'rgba(77, 150, 255, 0.06)';
        ctx.lineWidth = 5;
        // Triangle outline
        ctx.beginPath(); ctx.moveTo(70, 70); ctx.lineTo(150, 150); ctx.lineTo(40, 160); ctx.closePath(); ctx.stroke();
        // Circle outline
        ctx.beginPath(); ctx.arc(w - 100, 120, 60, 0, Math.PI * 2); ctx.stroke();
        // Square outline
        ctx.strokeRect(80, h - 160, 80, 80);

        // 2. Header Text
        ctx.fillStyle = '#2E3A59';
        ctx.textAlign = 'center';

        // Title "SERTIFIKAT PRESTASI"
        ctx.font = 'bold 36px Georgia, serif';
        ctx.fillText('SERTIFIKAT PRESTASI', w / 2, 90);

        // Subtitle "Dunia Bangun Datar"
        ctx.fillStyle = '#4D96FF';
        ctx.font = 'bold 20px "Fredoka", sans-serif';
        ctx.fillText('🏆 DETEKTIF BANGUN DATAR 🏆', w / 2, 130);

        // Divider Line
        ctx.beginPath();
        ctx.moveTo(w / 2 - 120, 150);
        ctx.lineTo(w / 2 + 120, 150);
        ctx.strokeStyle = '#FF8E9E';
        ctx.lineWidth = 3;
        ctx.stroke();

        // 3. Body text
        ctx.fillStyle = '#6A7B95';
        ctx.font = 'italic 16px "Quicksand", sans-serif';
        ctx.fillText('Dengan bangga diberikan kepada:', w / 2, 200);

        // Student Name (Large bold)
        ctx.fillStyle = '#FF5E7E';
        ctx.font = 'bold 38px "Fredoka", sans-serif';
        ctx.fillText(name.toUpperCase(), w / 2, 255);

        // Detail statement
        ctx.fillStyle = '#2E3A59';
        ctx.font = '16px "Quicksand", sans-serif';
        ctx.fillText('Telah berhasil menyelesaikan seluruh tantangan kuis interaktif', w / 2, 310);
        ctx.fillText('Topik Matematika Bangun Datar untuk Tingkat Sekolah Dasar', w / 2, 335);

        // Score Statement
        ctx.fillStyle = '#6BCB77';
        ctx.font = 'bold 24px "Fredoka", sans-serif';
        ctx.fillText(`Dengan Predikat: SANGAT BAIK (Skor: ${this.score}/100)`, w / 2, 385);

        // Date & Signatures Section
        const today = new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });
        
        ctx.fillStyle = '#6A7B95';
        ctx.font = '14px "Quicksand", sans-serif';
        ctx.fillText(`Dilaksanakan pada: ${today}`, w / 2, 430);

        // Left Signee: Mascot "Boni"
        ctx.fillStyle = '#2E3A59';
        ctx.font = 'bold 16px "Fredoka", sans-serif';
        ctx.fillText('Boni si Bot', 160, 480);
        ctx.font = '12px "Quicksand", sans-serif';
        ctx.fillStyle = '#6A7B95';
        ctx.fillText('Maskot Pembelajaran', 160, 500);
        
        // Draw small doodle sign for Boni
        ctx.strokeStyle = '#FF8E9E';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(160, 460, 10, 0, Math.PI * 2);
        ctx.moveTo(155, 455); ctx.lineTo(165, 465);
        ctx.stroke();

        // Right Signee: Guru
        ctx.fillStyle = '#2E3A59';
        ctx.font = 'bold 16px "Fredoka", sans-serif';
        ctx.fillText('Antigravity AI', w - 160, 480);
        ctx.font = '12px "Quicksand", sans-serif';
        ctx.fillStyle = '#6A7B95';
        ctx.fillText('Guru Pendamping', w - 160, 500);

        ctx.strokeStyle = '#4D96FF';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(w - 180, 460);
        ctx.quadraticCurveTo(w - 160, 445, w - 140, 460);
        ctx.stroke();

        // 4. Gold Seal Badge (SVG-like canvas drawing)
        const sealX = w / 2;
        const sealY = 480;

        ctx.fillStyle = '#FFD93D';
        ctx.beginPath();
        // Star seal ribbon pointers
        ctx.moveTo(sealX - 20, sealY + 15);
        ctx.lineTo(sealX - 35, sealY + 45);
        ctx.lineTo(sealX - 10, sealY + 38);
        ctx.lineTo(sealX, sealY + 45);
        ctx.lineTo(sealX + 10, sealY + 38);
        ctx.lineTo(sealX + 35, sealY + 45);
        ctx.lineTo(sealX + 20, sealY + 15);
        ctx.closePath();
        ctx.fill();

        // Gold Circle
        ctx.fillStyle = '#FFC93C';
        ctx.beginPath();
        ctx.arc(sealX, sealY, 25, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#B7950B';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Seal Text
        ctx.fillStyle = '#B7950B';
        ctx.font = 'bold 10px "Fredoka", sans-serif';
        ctx.fillText('LULUS', sealX, sealY + 4);
    }

    downloadCertificate() {
        Sound.playClick();
        const canvas = document.getElementById('certificate-canvas');
        const dataUrl = canvas.toDataURL('image/png');
        
        const link = document.createElement('a');
        link.download = 'Sertifikat_Detektif_Bangun_Datar.png';
        link.href = dataUrl;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    printCertificate() {
        Sound.playClick();
        const canvas = document.getElementById('certificate-canvas');
        const dataUrl = canvas.toDataURL('image/png');

        // Create an iframe to open printable view cleanly
        const windowContent = '<!DOCTYPE html><html><head><title>Cetak Sertifikat</title></head><body style="margin:0; display:flex; justify-content:center; align-items:center; height:100vh;"><img src="' + dataUrl + '" style="max-width:100%; max-height:100%;"></body></html>';
        const printWindow = window.open('', '_blank');
        
        printWindow.document.open();
        printWindow.document.write(windowContent);
        printWindow.document.close();
        
        // Wait for image loading
        printWindow.onload = function() {
            printWindow.print();
            printWindow.close();
        };
    }
}

// Bind to window to allow app.js triggering
document.addEventListener('DOMContentLoaded', () => {
    window.quizModule = new EducationalQuiz();
});

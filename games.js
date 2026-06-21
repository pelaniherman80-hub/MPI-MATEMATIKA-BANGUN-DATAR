/* ==========================================================================
   Dunia Bangun Datar - Educational Games Module (games.js)
   Manages Game 1: Drag & Drop (Detektif Bangun Datar) with Touch Support
   Manages Game 2: Shape Hunter (Pemburu Bangun)
   ========================================================================== */

class EducationalGames {
    constructor() {
        this.dragScore = 0;
        this.dragItems = [
            { id: 'item1', name: 'Jam Dinding', shape: 'lingkaran', icon: '⏰' },
            { id: 'item2', name: 'Papan Catur', shape: 'persegi', icon: '🏁' },
            { id: 'item3', name: 'Gantungan Baju', shape: 'segitiga', icon: '📐' },
            { id: 'item4', name: 'Koin Emas', shape: 'lingkaran', icon: '🪙' },
            { id: 'item5', name: 'Irisan Pizza', shape: 'segitiga', icon: '🍕' },
            { id: 'item6', name: 'Amplop Surat', shape: 'persegi-panjang', icon: '✉️' }
        ];

        // Target baskets configuration
        this.baskets = [
            { type: 'persegi', name: 'Kotak Persegi', icon: '🟦' },
            { type: 'persegi-panjang', name: 'Kotak Persegi Panjang', icon: '🧱' },
            { type: 'segitiga', name: 'Kotak Segitiga', icon: '🔺' },
            { type: 'lingkaran', name: 'Kotak Lingkaran', icon: '🟢' }
        ];

        // Shape Hunter states
        this.hunterScore = 0;
        this.hunterActiveTargetIndex = 0;
        this.hunterTargets = [
            { shape: 'segitiga', name: 'Segitiga', total: 4 },
            { shape: 'lingkaran', name: 'Lingkaran', total: 5 },
            { shape: 'persegi', name: 'Persegi', total: 3 },
            { shape: 'persegi-panjang', name: 'Persegi Panjang', total: 4 }
        ];
        this.hunterFoundCount = 0;

        this.init();
    }

    init() {
        // Selection buttons
        document.querySelector('#card-game-drag button').addEventListener('click', () => this.startDragGame());
        document.querySelector('#card-game-hunter button').addEventListener('click', () => this.startHunterGame());

        // Back to Menu buttons
        document.querySelectorAll('.btn-back-games').forEach(btn => {
            btn.addEventListener('click', () => {
                Sound.playClick();
                this.resetToMenu();
            });
        });

        // Replay buttons
        document.getElementById('btn-replay-drag').addEventListener('click', () => {
            Sound.playClick();
            this.startDragGame();
        });
        document.getElementById('btn-replay-hunter').addEventListener('click', () => {
            Sound.playClick();
            this.startHunterGame();
        });
    }

    resetToMenu() {
        document.getElementById('games-selection-panel').classList.remove('hidden');
        document.getElementById('workspace-game-drag').classList.add('hidden');
        document.getElementById('workspace-game-hunter').classList.add('hidden');
    }

    /* ==========================================================================
       GAME 1: DETEKTIF BANGUN DATAR (DRAG & DROP) LOGIC
       ========================================================================== */
    startDragGame() {
        Sound.playClick();
        document.getElementById('games-selection-panel').classList.add('hidden');
        document.getElementById('workspace-game-drag').classList.remove('hidden');
        document.getElementById('drag-success-overlay').classList.add('hidden');
        
        this.dragScore = 0;
        document.getElementById('drag-score').innerText = '0';

        this.renderDragGame();
        this.initDragAndDropEvents();
    }

    renderDragGame() {
        // Shuffle draggable items
        const shuffledItems = [...this.dragItems].sort(() => Math.random() - 0.5);
        
        const itemsContainer = document.getElementById('draggable-items-container');
        itemsContainer.innerHTML = '';
        shuffledItems.forEach(item => {
            const div = document.createElement('div');
            div.className = 'drag-item';
            div.setAttribute('draggable', 'true');
            div.setAttribute('id', item.id);
            div.setAttribute('data-shape', item.shape);
            div.innerHTML = `
                <div style="font-size: 2.2rem; margin-bottom: 5px;">${item.icon}</div>
                <span>${item.name}</span>
            `;
            itemsContainer.appendChild(div);
        });

        // Render baskets
        const basketsContainer = document.getElementById('droppable-targets-container');
        basketsContainer.innerHTML = '';
        this.baskets.forEach(basket => {
            const div = document.createElement('div');
            div.className = 'drop-basket';
            div.setAttribute('data-target-shape', basket.type);
            div.innerHTML = `
                <div class="basket-icon-wrapper">
                    <span style="font-size: 2rem;">${basket.icon}</span>
                </div>
                <div class="basket-title">${basket.name}</div>
                <div class="basket-contents"></div>
            `;
            basketsContainer.appendChild(div);
        });
    }

    initDragAndDropEvents() {
        const items = document.querySelectorAll('.drag-item');
        const baskets = document.querySelectorAll('.drop-basket');

        // DESKTOP DRAG & DROP
        items.forEach(item => {
            item.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('text/plain', item.id);
                item.style.opacity = '0.5';
            });

            item.addEventListener('dragend', () => {
                item.style.opacity = '1';
            });
        });

        baskets.forEach(basket => {
            basket.addEventListener('dragover', (e) => {
                e.preventDefault();
                basket.classList.add('drag-over');
            });

            basket.addEventListener('dragleave', () => {
                basket.classList.remove('drag-over');
            });

            basket.addEventListener('drop', (e) => {
                e.preventDefault();
                basket.classList.remove('drag-over');
                const itemId = e.dataTransfer.getData('text/plain');
                const dragEl = document.getElementById(itemId);
                if (dragEl) {
                    this.handleItemDrop(dragEl, basket);
                }
            });
        });

        // MOBILE TOUCH SUPPORT FALLBACK
        // Touch events need special handling since touchmove doesn't trigger dragover/drop
        items.forEach(item => {
            let touchStartX = 0;
            let touchStartY = 0;
            let originalX = 0;
            let originalY = 0;

            item.addEventListener('touchstart', (e) => {
                const touch = e.touches[0];
                touchStartX = touch.clientX;
                touchStartY = touch.clientY;
                
                // Get current bounding box to offsets
                const rect = item.getBoundingClientRect();
                originalX = rect.left;
                originalY = rect.top;

                item.style.position = 'relative';
                item.style.zIndex = '1000';
            }, { passive: true });

            item.addEventListener('touchmove', (e) => {
                const touch = e.touches[0];
                const dx = touch.clientX - touchStartX;
                const dy = touch.clientY - touchStartY;
                
                item.style.transform = `translate(${dx}px, ${dy}px)`;
            }, { passive: true });

            item.addEventListener('touchend', (e) => {
                const touch = e.changedTouches[0];
                const endX = touch.clientX;
                const endY = touch.clientY;

                // Reset position styling
                item.style.position = '';
                item.style.zIndex = '';
                item.style.transform = '';

                // Find element underneath the touch end point
                const elementUnder = document.elementFromPoint(endX, endY);
                if (!elementUnder) return;

                // Traverse up to find the drop basket
                const basket = elementUnder.closest('.drop-basket');
                if (basket) {
                    this.handleItemDrop(item, basket);
                }
            });
        });
    }

    handleItemDrop(itemEl, basketEl) {
        const itemShape = itemEl.getAttribute('data-shape');
        const basketShape = basketEl.getAttribute('data-target-shape');

        if (itemShape === basketShape) {
            // Correct match!
            basketEl.querySelector('.basket-contents').appendChild(itemEl);
            itemEl.setAttribute('draggable', 'false');
            itemEl.classList.add('correct');
            
            // Remove touch event listeners simply by replacing outerHTML (optional, but CSS disabled is simpler)
            itemEl.style.pointerEvents = 'none';

            this.dragScore++;
            document.getElementById('drag-score').innerText = this.dragScore;

            this.showFeedbackToast(true, 'Hebat! Pengelompokan yang tepat.');
            Sound.playCorrect();

            // Check if game complete
            if (this.dragScore === this.dragItems.length) {
                setTimeout(() => {
                    this.showDragSuccessScreen();
                }, 800);
            }
        } else {
            // Wrong match!
            this.showFeedbackToast(false, 'Kurang tepat, ayo coba lagi!');
            Sound.playWrong();

            // Brief wiggle animation on basket
            basketEl.classList.add('wrong-shake');
            setTimeout(() => basketEl.classList.remove('wrong-shake'), 500);
        }
    }

    showFeedbackToast(isCorrect, message) {
        const toast = document.getElementById('drag-feedback-toast');
        const text = document.getElementById('drag-feedback-text');
        const emoji = document.getElementById('drag-feedback-emoji');

        toast.className = 'game-feedback-toast';
        toast.classList.add(isCorrect ? 'correct' : 'wrong');
        
        emoji.innerText = isCorrect ? '🌟' : '💡';
        text.innerText = message;

        toast.classList.remove('hidden');

        // Clear existing timer if any
        if (this.toastTimer) clearTimeout(this.toastTimer);

        this.toastTimer = setTimeout(() => {
            toast.classList.add('hidden');
        }, 2000);
    }

    showDragSuccessScreen() {
        Sound.playFanfare();
        const overlay = document.getElementById('drag-success-overlay');
        document.getElementById('drag-final-score').innerText = `${this.dragScore}/${this.dragItems.length}`;
        overlay.classList.remove('hidden');
    }


    /* ==========================================================================
       GAME 2: PEMBURU BANGUN (SHAPE HUNTER) LOGIC
       ========================================================================== */
    startHunterGame() {
        Sound.playClick();
        document.getElementById('games-selection-panel').classList.add('hidden');
        document.getElementById('workspace-game-hunter').classList.remove('hidden');
        document.getElementById('hunter-success-overlay').classList.add('hidden');

        this.hunterScore = 0;
        this.hunterActiveTargetIndex = 0;
        this.hunterFoundCount = 0;
        document.getElementById('hunter-score-val').innerText = '0';

        // Clear found classes on SVGs
        const huntItems = document.querySelectorAll('.hunt-item');
        huntItems.forEach(item => {
            item.classList.remove('found');
            // Remove overlay highlighting colors
            item.style.fill = '';
        });

        this.updateHunterTargetUI();
        this.initHunterEvents();
    }

    updateHunterTargetUI() {
        const currentTarget = this.hunterTargets[this.hunterActiveTargetIndex];
        
        // Count already found items for current shape
        const foundForThisShape = document.querySelectorAll(`.hunt-item.found[data-shape="${currentTarget.shape}"]`).length;
        
        document.getElementById('hunter-target-name').innerText = currentTarget.name;
        document.getElementById('hunter-target-found').innerText = foundForThisShape;
        document.getElementById('hunter-target-total').innerText = currentTarget.total;
        document.getElementById('hunter-instruction-shape').innerText = currentTarget.name;

        // Render checklist items in the sidebar
        const checklistContainer = document.getElementById('hunter-checklist-items');
        checklistContainer.innerHTML = '';

        this.hunterTargets.forEach((tgt, idx) => {
            const foundCount = document.querySelectorAll(`.hunt-item.found[data-shape="${tgt.shape}"]`).length;
            const isCompleted = foundCount === tgt.total;
            const isActive = idx === this.hunterActiveTargetIndex;

            const row = document.createElement('div');
            row.className = `checklist-row ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`;
            row.innerHTML = `
                <span>${tgt.name} (${foundCount}/${tgt.total})</span>
                <span class="check-icon">${isCompleted ? '✅' : isActive ? '🎯' : '🔒'}</span>
            `;
            checklistContainer.appendChild(row);
        });
    }

    initHunterEvents() {
        const huntItems = document.querySelectorAll('.hunt-item');
        
        // Remove existing listener clone
        const newCanvas = document.getElementById('hunter-svg-canvas').cloneNode(true);
        document.getElementById('hunter-svg-canvas').parentNode.replaceChild(newCanvas, document.getElementById('hunter-svg-canvas'));

        // Bind events on the new SVG canvas items
        const newHuntItems = document.querySelectorAll('.hunt-item');
        newHuntItems.forEach(item => {
            item.addEventListener('click', (e) => {
                const clickedItem = e.currentTarget;
                
                // If item is already found, do nothing
                if (clickedItem.classList.contains('found')) return;

                const clickedShape = clickedItem.getAttribute('data-shape');
                const clickedName = clickedItem.getAttribute('data-name');
                const target = this.hunterTargets[this.hunterActiveTargetIndex];

                if (clickedShape === target.shape) {
                    // Correct!
                    clickedItem.classList.add('found');
                    Sound.playCorrect();
                    
                    // Show bubble feedback on mascot
                    this.showHunterBubbleFeedback(true, `Hebat! Kamu menemukan ${clickedName} berbentuk ${target.name}!`);

                    // Update score
                    this.hunterScore += 10;
                    document.getElementById('hunter-score-val').innerText = this.hunterScore;

                    // Update UI
                    this.updateHunterTargetUI();

                    // Check if current target shape completed
                    const foundCount = document.querySelectorAll(`.hunt-item.found[data-shape="${target.shape}"]`).length;
                    if (foundCount === target.total) {
                        this.advanceHunterTarget();
                    }
                } else {
                    // Incorrect shape clicked
                    Sound.playWrong();
                    const wrongShapeName = this.baskets.find(b => b.type === clickedShape)?.name.replace('Kotak ', '') || clickedShape;
                    this.showHunterBubbleFeedback(false, `Itu adalah ${clickedName} berbentuk ${wrongShapeName}. Cari bentuk ${target.name} dulu ya!`);

                    // Flash wrong class briefly
                    clickedItem.style.fill = '#FF8E9E';
                    setTimeout(() => {
                        if (!clickedItem.classList.contains('found')) {
                            clickedItem.style.fill = '';
                        }
                    }, 500);
                }
            });
        });
    }

    showHunterBubbleFeedback(isCorrect, text) {
        const tipBubble = document.querySelector('.hunter-mascot-tip .tip-text');
        const tipAvatar = document.querySelector('.hunter-mascot-tip .tip-avatar');
        
        tipAvatar.innerText = isCorrect ? '🤖🎉' : '🤖💡';
        tipBubble.innerText = text;
    }

    advanceHunterTarget() {
        if (this.hunterActiveTargetIndex < this.hunterTargets.length - 1) {
            // Next target shape
            this.hunterActiveTargetIndex++;
            const nextTarget = this.hunterTargets[this.hunterActiveTargetIndex];
            
            setTimeout(() => {
                this.showHunterBubbleFeedback(true, `Luar biasa! Target berikutnya: Cari bentuk ${nextTarget.name}!`);
                this.updateHunterTargetUI();
            }, 1000);
        } else {
            // Completed all!
            setTimeout(() => {
                this.showHunterSuccessScreen();
            }, 1000);
        }
    }

    showHunterSuccessScreen() {
        Sound.playFanfare();
        const overlay = document.getElementById('hunter-success-overlay');
        document.getElementById('hunter-final-score').innerText = this.hunterScore;
        overlay.classList.remove('hidden');
    }
}

// Inject styling for shaking animation for incorrect drop
const shakeStyle = document.createElement("style");
shakeStyle.innerText = `
@keyframes wrongShake {
    0%, 100% { transform: translateX(0); }
    20%, 60% { transform: translateX(-8px); }
    40%, 80% { transform: translateX(8px); }
}
.wrong-shake {
    animation: wrongShake 0.5s ease-in-out;
    border-color: #FF6B6B !important;
    background-color: #FDEDEC !important;
}
`;
document.head.appendChild(shakeStyle);

// Bind to window to allow app.js triggering
document.addEventListener('DOMContentLoaded', () => {
    window.gamesModule = new EducationalGames();
});

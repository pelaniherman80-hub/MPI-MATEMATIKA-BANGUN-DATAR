/* ==========================================================================
   Dunia Bangun Datar - Learning Module Script (learning.js)
   Manages Interactive Visualizer, Sliders, Formula Calculations, and Properties
   ========================================================================== */

class ShapeLearningModule {
    constructor() {
        this.currentShape = 'persegi';
        this.shapeData = {
            'persegi': {
                name: 'Persegi',
                description: 'Bangun datar yang memiliki 4 sisi sama panjang.',
                properties: [
                    'Memiliki 4 sisi sama panjang (sisi AB = BC = CD = DA).',
                    'Memiliki 4 sudut siku-siku yang sama besar (90°).',
                    'Memiliki 4 simetri lipat dan 4 simetri putar.',
                    'Dua diagonalnya sama panjang dan saling tegak lurus.'
                ],
                formulas: {
                    keliling: 'K = 4 \\times s',
                    luas: 'L = s \\times s'
                },
                sliders: [
                    { id: 'sisi', name: 'Panjang Sisi (s)', min: 30, max: 120, val: 80, step: 1, unit: 'cm' }
                ],
                examples: [
                    { name: 'Ubin Lantai', icon: 'square-tile' },
                    { name: 'Papan Catur', icon: 'chess-board' },
                    { name: 'Roti Tawar', icon: 'bread-slice' }
                ]
            },
            'persegi-panjang': {
                name: 'Persegi Panjang',
                description: 'Bangun datar segi empat yang sisi berhadapannya sejajar dan sama panjang.',
                properties: [
                    'Sisi-sisi yang berhadapan sama panjang (panjang dan lebar).',
                    'Memiliki 4 sudut siku-siku (90°).',
                    'Memiliki 2 simetri lipat dan 2 simetri putar.',
                    'Kedua diagonalnya sama panjang dan saling membagi dua sama besar.'
                ],
                formulas: {
                    keliling: 'K = 2 \\times (p + l)',
                    luas: 'L = p \\times l'
                },
                sliders: [
                    { id: 'panjang', name: 'Panjang (p)', min: 40, max: 140, val: 100, step: 1, unit: 'cm' },
                    { id: 'lebar', name: 'Lebar (l)', min: 20, max: 100, val: 60, step: 1, unit: 'cm' }
                ],
                examples: [
                    { name: 'Papan Tulis', icon: 'blackboard' },
                    { name: 'Layar Handphone', icon: 'phone-screen' },
                    { name: 'Pintu', icon: 'door' }
                ]
            },
            'segitiga': {
                name: 'Segitiga Siku-Siku',
                description: 'Bangun datar tiga sisi di mana salah satu sudutnya bernilai 90 derajat.',
                properties: [
                    'Memiliki 3 sisi dan 3 sudut.',
                    'Memiliki 1 sudut siku-siku (90°).',
                    'Sisi miring (hipotenusa) diperoleh menggunakan rumus Pythagoras.',
                    'Jumlah ketiga sudutnya selalu 180°.'
                ],
                formulas: {
                    keliling: 'K = a + t + m',
                    luas: 'L = \\frac{1}{2} \\times a \\times t'
                },
                sliders: [
                    { id: 'alas', name: 'Alas (a)', min: 30, max: 130, val: 80, step: 1, unit: 'cm' },
                    { id: 'tinggi', name: 'Tinggi (t)', min: 30, max: 130, val: 80, step: 1, unit: 'cm' }
                ],
                examples: [
                    { name: 'Penggaris Segitiga', icon: 'triangle-ruler' },
                    { name: 'Gantungan Baju', icon: 'hanger' },
                    { name: 'Atap Rumah', icon: 'roof-triangle' }
                ]
            },
            'lingkaran': {
                name: 'Lingkaran',
                description: 'Himpunan titik-titik yang memiliki jarak yang sama terhadap titik pusat.',
                properties: [
                    'Memiliki 1 sisi melengkung tak terhingga.',
                    'Tidak memiliki titik sudut.',
                    'Jarak dari pusat ke titik terluar disebut jari-jari (r).',
                    'Memiliki simetri lipat dan simetri putar tak terhingga.'
                ],
                formulas: {
                    keliling: 'K = 2 \\times \\pi \\times r',
                    luas: 'L = \\pi \\times r^2'
                },
                sliders: [
                    { id: 'jari-jari', name: 'Jari-jari (r)', min: 20, max: 70, val: 50, step: 1, unit: 'cm' }
                ],
                examples: [
                    { name: 'Jam Dinding', icon: 'wall-clock' },
                    { name: 'Roda Sepeda', icon: 'wheel' },
                    { name: 'Koin Logam', icon: 'coin' }
                ]
            },
            'jajar-genjang': {
                name: 'Jajar Genjang',
                description: 'Bangun datar dua dimensi yang dibentuk oleh dua pasang rusuk yang masing-masing sama panjang dan sejajar dengan pasangannya.',
                properties: [
                    'Sisi yang berhadapan sejajar dan sama panjang.',
                    'Sudut yang berhadapan sama besar.',
                    'Tidak memiliki simetri lipat.',
                    'Memiliki 2 simetri putar.'
                ],
                formulas: {
                    keliling: 'K = 2 \\times (a + b)',
                    luas: 'L = a \\times t'
                },
                sliders: [
                    { id: 'alas', name: 'Alas (a)', min: 40, max: 120, val: 90, step: 1, unit: 'cm' },
                    { id: 'tinggi', name: 'Tinggi (t)', min: 30, max: 90, val: 60, step: 1, unit: 'cm' }
                ],
                examples: [
                    { name: 'Penghapus', icon: 'eraser' },
                    { name: 'Wajik Kue', icon: 'cake-diamond' },
                    { name: 'Pola Batik', icon: 'batik-pattern' }
                ]
            },
            'trapesium': {
                name: 'Trapesium Sama Kaki',
                description: 'Bangun datar segi empat yang mempunyai tepat sepasang sisi sejajar.',
                properties: [
                    'Memiliki sepasang sisi sejajar (sisi atas dan sisi bawah).',
                    'Memiliki sepasang kaki (sisi miring) yang sama panjang.',
                    'Memiliki 1 simetri lipat.',
                    'Jumlah sudut yang berdekatan di antara dua garis sejajar adalah 180°.'
                ],
                formulas: {
                    keliling: 'K = a + b + (2 \\times m)',
                    luas: 'L = \\frac{(a + b) \\times t}{2}'
                },
                sliders: [
                    { id: 'sisi-atas', name: 'Sisi Atas (a)', min: 20, max: 80, val: 50, step: 1, unit: 'cm' },
                    { id: 'sisi-bawah', name: 'Sisi Bawah (b)', min: 80, max: 140, val: 110, step: 1, unit: 'cm' },
                    { id: 'tinggi', name: 'Tinggi (t)', min: 30, max: 90, val: 60, step: 1, unit: 'cm' }
                ],
                examples: [
                    { name: 'Tas Tangan', icon: 'handbag' },
                    { name: 'Pot Bunga', icon: 'flowerpot' },
                    { name: 'Perahu Layar', icon: 'sailboat-bottom' }
                ]
            }
        };

        this.init();
    }

    init() {
        const sidebar = document.querySelector('.shapes-sidebar');
        if (!sidebar) return;

        // Bind Sidebar selectors
        const selectors = sidebar.querySelectorAll('.shape-selector');
        selectors.forEach(sel => {
            sel.addEventListener('click', (e) => {
                const targetBtn = e.target.closest('.shape-selector');
                if (!targetBtn) return;
                
                selectors.forEach(b => b.classList.remove('active'));
                targetBtn.classList.add('active');
                
                this.currentShape = targetBtn.getAttribute('data-shape');
                this.refresh();
                Sound.playClick();
            });
        });

        this.refresh();
    }

    // Refresh visualizer & controls for current shape
    refresh() {
        const data = this.shapeData[this.currentShape];
        if (!data) return;

        // Render sliders
        const slidersContainer = document.getElementById('sliders-container');
        slidersContainer.innerHTML = '';
        
        data.sliders.forEach(slider => {
            const group = document.createElement('div');
            group.className = 'slider-group';
            group.innerHTML = `
                <div class="slider-label">
                    <span>${slider.name}</span>
                    <span id="label-${slider.id}">${slider.val} ${slider.unit}</span>
                </div>
                <input type="range" class="slider-input" id="slide-${slider.id}" 
                    min="${slider.min}" max="${slider.max}" value="${slider.val}" step="${slider.step}">
            `;
            slidersContainer.appendChild(group);

            // Bind input event to update calculations & SVG dynamically
            const input = group.querySelector('input');
            input.addEventListener('input', (e) => {
                slider.val = parseFloat(e.target.value);
                document.getElementById(`label-${slider.id}`).innerText = `${slider.val} ${slider.unit}`;
                this.calculateAndDraw();
            });
        });

        // Load Properties
        const propList = document.getElementById('shape-properties-list');
        propList.innerHTML = '';
        data.properties.forEach(prop => {
            const li = document.createElement('li');
            li.innerText = prop;
            propList.appendChild(li);
        });

        // Load static formula texts
        document.getElementById('formula-keliling-text').innerText = data.formulas.keliling.replace(/\\times/g, '×').replace(/\\frac{([^}]+)}{([^}]+)}/g, '($1 / $2)').replace(/\^2/g, '²');
        document.getElementById('formula-luas-text').innerText = data.formulas.luas.replace(/\\times/g, '×').replace(/\\frac{([^}]+)}{([^}]+)}/g, '($1 / $2)').replace(/\^2/g, '²');

        // Render Real world examples
        this.renderExamples(data.examples);

        // Perform initial calculations and SVG drawing
        this.calculateAndDraw();
    }

    // Calculate Perimeter (Keliling) and Area (Luas) & Update SVG Visualizer
    calculateAndDraw() {
        const svg = document.getElementById('shape-visualizer');
        svg.innerHTML = ''; // Clear SVG canvas
        
        const width = 300;
        const height = 300;
        const cx = width / 2;
        const cy = height / 2;

        let keliling = 0;
        let luas = 0;
        let kelilingFormula = "";
        let luasFormula = "";

        const sliders = this.shapeData[this.currentShape].sliders;
        const vals = {};
        sliders.forEach(s => { vals[s.id] = s.val; });

        // Colors for geometric shapes (Nice pastel fill and stroke)
        const shapeFill = 'rgba(77, 150, 255, 0.2)';
        const shapeStroke = '#4D96FF';
        const strokeWidth = 5;

        if (this.currentShape === 'persegi') {
            const s = vals['sisi'];
            keliling = 4 * s;
            luas = s * s;

            kelilingFormula = `4 × ${s}`;
            luasFormula = `${s} × ${s}`;

            // Draw square
            const rectSize = s * 1.5; // Scale for visual visibility
            const x = cx - (rectSize / 2);
            const y = cy - (rectSize / 2);
            
            const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            rect.setAttribute('x', x);
            rect.setAttribute('y', y);
            rect.setAttribute('width', rectSize);
            rect.setAttribute('height', rectSize);
            rect.setAttribute('fill', shapeFill);
            rect.setAttribute('stroke', shapeStroke);
            rect.setAttribute('stroke-width', strokeWidth);
            rect.setAttribute('rx', 4);
            svg.appendChild(rect);

            // Add dimension label
            this.addTextLabel(svg, cx, y - 10, `s = ${s} cm`, '#2E3A59');

        } else if (this.currentShape === 'persegi-panjang') {
            const p = vals['panjang'];
            const l = vals['lebar'];
            keliling = 2 * (p + l);
            luas = p * l;

            kelilingFormula = `2 × (${p} + ${l})`;
            luasFormula = `${p} × ${l}`;

            // Draw rectangle
            const w = p * 1.3;
            const h = l * 1.3;
            const x = cx - (w / 2);
            const y = cy - (h / 2);

            const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            rect.setAttribute('x', x);
            rect.setAttribute('y', y);
            rect.setAttribute('width', w);
            rect.setAttribute('height', h);
            rect.setAttribute('fill', shapeFill);
            rect.setAttribute('stroke', shapeStroke);
            rect.setAttribute('stroke-width', strokeWidth);
            rect.setAttribute('rx', 4);
            svg.appendChild(rect);

            // Labels
            this.addTextLabel(svg, cx, y - 10, `p = ${p} cm`, '#2E3A59');
            this.addTextLabel(svg, x - 35, cy + 5, `l = ${l} cm`, '#2E3A59', 'start');

        } else if (this.currentShape === 'segitiga') {
            const a = vals['alas'];
            const t = vals['tinggi'];
            const m = Math.sqrt(a * a + t * t);
            
            keliling = a + t + m;
            luas = 0.5 * a * t;

            kelilingFormula = `${a} + ${t} + ${m.toFixed(1)}`;
            luasFormula = `½ × ${a} × ${t}`;

            // Draw right triangle
            const scale = 1.3;
            const w = a * scale;
            const h = t * scale;
            const startX = cx - (w / 2);
            const startY = cy + (h / 2);

            const tri = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
            const pts = `${startX},${startY} ${startX + w},${startY} ${startX},${startY - h}`;
            tri.setAttribute('points', pts);
            tri.setAttribute('fill', shapeFill);
            tri.setAttribute('stroke', shapeStroke);
            tri.setAttribute('stroke-width', strokeWidth);
            svg.appendChild(tri);

            // Draw right-angle marker (L-shape corner)
            const rightAngle = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            rightAngle.setAttribute('d', `M ${startX},${startY - 15} L ${startX + 15},${startY - 15} L ${startX + 15},${startY}`);
            rightAngle.setAttribute('fill', 'none');
            rightAngle.setAttribute('stroke', '#FF8E9E');
            rightAngle.setAttribute('stroke-width', 2);
            svg.appendChild(rightAngle);

            // Labels
            this.addTextLabel(svg, startX + (w / 2), startY + 20, `alas = ${a} cm`, '#2E3A59');
            this.addTextLabel(svg, startX - 45, startY - (h / 2), `tinggi = ${t} cm`, '#2E3A59', 'start');
            this.addTextLabel(svg, startX + (w / 2) + 15, startY - (h / 2) - 10, `m = ${m.toFixed(1)} cm`, '#6A7B95');

        } else if (this.currentShape === 'lingkaran') {
            const r = vals['jari-jari'];
            keliling = 2 * 3.14159 * r;
            luas = 3.14159 * r * r;

            kelilingFormula = `2 × 3.14 × ${r}`;
            luasFormula = `3.14 × ${r}²`;

            // Draw circle
            const radius = r * 1.8;
            const circ = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circ.setAttribute('cx', cx);
            circ.setAttribute('cy', cy);
            circ.setAttribute('r', radius);
            circ.setAttribute('fill', shapeFill);
            circ.setAttribute('stroke', shapeStroke);
            circ.setAttribute('stroke-width', strokeWidth);
            svg.appendChild(circ);

            // Center Point
            const pt = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            pt.setAttribute('cx', cx);
            pt.setAttribute('cy', cy);
            pt.setAttribute('r', 5);
            pt.setAttribute('fill', '#FF8E9E');
            svg.appendChild(pt);

            // Radius Line
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', cx);
            line.setAttribute('y1', cy);
            line.setAttribute('x2', cx + radius);
            line.setAttribute('y2', cy);
            line.setAttribute('stroke', '#FF8E9E');
            line.setAttribute('stroke-width', 3);
            line.setAttribute('stroke-dasharray', '4,4');
            svg.appendChild(line);

            // Label
            this.addTextLabel(svg, cx + (radius / 2), cy - 10, `r = ${r} cm`, '#2E3A59');

        } else if (this.currentShape === 'jajar-genjang') {
            const a = vals['alas'];
            const t = vals['tinggi'];
            const dx = 35; // slope constant
            const m = Math.sqrt(dx * dx + t * t); // slant height
            
            keliling = 2 * (a + m);
            luas = a * t;

            kelilingFormula = `2 × (${a} + ${m.toFixed(1)})`;
            luasFormula = `${a} × ${t}`;

            // Draw parallelogram
            const scale = 1.3;
            const w = a * scale;
            const h = t * scale;
            const slope = dx * scale;
            
            const startX = cx - (w / 2) - (slope / 4);
            const startY = cy + (h / 2);

            const pg = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
            const pts = `
                ${startX},${startY} 
                ${startX + w},${startY} 
                ${startX + w + slope},${startY - h} 
                ${startX + slope},${startY - h}
            `;
            pg.setAttribute('points', pts);
            pg.setAttribute('fill', shapeFill);
            pg.setAttribute('stroke', shapeStroke);
            pg.setAttribute('stroke-width', strokeWidth);
            svg.appendChild(pg);

            // Height indicator line
            const hLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            hLine.setAttribute('x1', startX + slope);
            hLine.setAttribute('y1', startY - h);
            hLine.setAttribute('x2', startX + slope);
            hLine.setAttribute('y2', startY);
            hLine.setAttribute('stroke', '#FF8E9E');
            hLine.setAttribute('stroke-width', 3);
            hLine.setAttribute('stroke-dasharray', '4,4');
            svg.appendChild(hLine);

            // Labels
            this.addTextLabel(svg, startX + (w / 2), startY + 20, `alas (a) = ${a} cm`, '#2E3A59');
            this.addTextLabel(svg, startX + slope - 35, startY - (h / 2), `t = ${t} cm`, '#FF5E7E');
            this.addTextLabel(svg, startX + w + (slope / 2) + 15, startY - (h / 2) + 10, `m = ${m.toFixed(1)} cm`, '#6A7B95');

        } else if (this.currentShape === 'trapesium') {
            const a = vals['sisi-atas'];
            const b = vals['sisi-bawah'];
            const t = vals['tinggi'];
            
            // Side length of legs
            const dx = (b - a) / 2;
            const m = Math.sqrt(dx * dx + t * t);

            keliling = a + b + (2 * m);
            luas = ((a + b) * t) / 2;

            kelilingFormula = `${a} + ${b} + (2 × ${m.toFixed(1)})`;
            luasFormula = `((${a} + ${b}) × ${t}) / 2`;

            // Draw isosceles trapezoid
            const scale = 1.3;
            const wTop = a * scale;
            const wBottom = b * scale;
            const h = t * scale;
            const diffX = (wBottom - wTop) / 2;

            const startX = cx - (wBottom / 2);
            const startY = cy + (h / 2);

            const trap = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
            const pts = `
                ${startX},${startY} 
                ${startX + wBottom},${startY} 
                ${startX + wBottom - diffX},${startY - h} 
                ${startX + diffX},${startY - h}
            `;
            trap.setAttribute('points', pts);
            trap.setAttribute('fill', shapeFill);
            trap.setAttribute('stroke', shapeStroke);
            trap.setAttribute('stroke-width', strokeWidth);
            svg.appendChild(trap);

            // Height indicator line
            const hLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            hLine.setAttribute('x1', startX + diffX);
            hLine.setAttribute('y1', startY - h);
            hLine.setAttribute('x2', startX + diffX);
            hLine.setAttribute('y2', startY);
            hLine.setAttribute('stroke', '#FF8E9E');
            hLine.setAttribute('stroke-width', 3);
            hLine.setAttribute('stroke-dasharray', '4,4');
            svg.appendChild(hLine);

            // Labels
            this.addTextLabel(svg, cx, startY - h - 10, `sisi atas (a) = ${a} cm`, '#2E3A59');
            this.addTextLabel(svg, cx, startY + 20, `sisi bawah (b) = ${b} cm`, '#2E3A59');
            this.addTextLabel(svg, startX + diffX - 35, startY - (h / 2), `t = ${t} cm`, '#FF5E7E');
            this.addTextLabel(svg, startX + (diffX / 2) - 20, startY - (h / 2) + 5, `m = ${m.toFixed(1)} cm`, '#6A7B95');
        }

        // Render results into HTML UI
        document.getElementById('keliling-value').innerText = `${keliling.toFixed(1).replace('.0', '')} cm`;
        document.getElementById('keliling-formula-step').innerText = `= ${kelilingFormula}`;
        
        document.getElementById('luas-value').innerText = `${luas.toFixed(1).replace('.0', '')} cm²`;
        document.getElementById('luas-formula-step').innerText = `= ${luasFormula}`;
    }

    addTextLabel(svg, x, y, textStr, fill = '#2E3A59', anchor = 'middle') {
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', x);
        text.setAttribute('y', y);
        text.setAttribute('fill', fill);
        text.setAttribute('font-family', 'Fredoka, sans-serif');
        text.setAttribute('font-size', '14px');
        text.setAttribute('font-weight', 'bold');
        text.setAttribute('text-anchor', anchor);
        text.textContent = textStr;
        svg.appendChild(text);
    }

    // Dynamic Render of SVG examples
    renderExamples(examples) {
        const container = document.getElementById('shape-examples-container');
        container.innerHTML = '';

        examples.forEach(ex => {
            const card = document.createElement('div');
            card.className = 'example-item-card';

            // Generate an inline micro SVG based on icon types
            let svgMarkup = '';
            if (ex.icon === 'square-tile') {
                svgMarkup = `
                    <svg width="60" height="60" viewBox="0 0 60 60">
                        <rect x="5" y="5" width="50" height="50" fill="#FFCC80" stroke="#FFB74D" stroke-width="2" rx="3" />
                        <line x1="5" y1="30" x2="55" y2="30" stroke="#FFB74D" stroke-width="1.5" />
                        <line x1="30" y1="5" x2="30" y2="55" stroke="#FFB74D" stroke-width="1.5" />
                    </svg>
                `;
            } else if (ex.icon === 'chess-board') {
                svgMarkup = `
                    <svg width="60" height="60" viewBox="0 0 60 60">
                        <rect x="5" y="5" width="50" height="50" fill="#2E3A59" stroke="#E4E7EB" stroke-width="2" />
                        <!-- Checkerboard squares -->
                        <rect x="5" y="5" width="12.5" height="12.5" fill="white" />
                        <rect x="30" y="5" width="12.5" height="12.5" fill="white" />
                        <rect x="17.5" y="17.5" width="12.5" height="12.5" fill="white" />
                        <rect x="42.5" y="17.5" width="12.5" height="12.5" fill="white" />
                        <rect x="5" y="30" width="12.5" height="12.5" fill="white" />
                        <rect x="30" y="30" width="12.5" height="12.5" fill="white" />
                        <rect x="17.5" y="42.5" width="12.5" height="12.5" fill="white" />
                        <rect x="42.5" y="42.5" width="12.5" height="12.5" fill="white" />
                    </svg>
                `;
            } else if (ex.icon === 'bread-slice') {
                svgMarkup = `
                    <svg width="60" height="60" viewBox="0 0 60 60">
                        <path d="M 12 18 C 12 8, 48 8, 48 18 L 48 48 C 48 52, 44 55, 40 55 L 20 55 C 16 55, 12 52, 12 48 Z" fill="#FFE0B2" stroke="#8D6E63" stroke-width="3" />
                        <path d="M 18 20 C 18 12, 42 12, 42 20" fill="none" stroke="#E0F2F1" stroke-width="2" />
                    </svg>
                `;
            } else if (ex.icon === 'blackboard') {
                svgMarkup = `
                    <svg width="80" height="50" viewBox="0 0 80 50">
                        <!-- Frame -->
                        <rect x="2" y="2" width="76" height="46" fill="#8D6E63" rx="4" />
                        <!-- Board -->
                        <rect x="6" y="6" width="68" height="38" fill="#1B4D3E" rx="2" />
                        <!-- Chalk writing -->
                        <path d="M 15 15 C 20 12, 25 18, 30 15 M 35 25 Q 42 20, 50 30" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" />
                    </svg>
                `;
            } else if (ex.icon === 'phone-screen') {
                svgMarkup = `
                    <svg width="40" height="70" viewBox="0 0 40 70">
                        <rect x="2" y="2" width="36" height="66" fill="#2E3A59" rx="6" stroke="#4D96FF" stroke-width="2" />
                        <rect x="4" y="6" width="32" height="52" fill="#E3F2FD" rx="2" />
                        <circle cx="20" cy="63" r="3" fill="#6A7B95" />
                    </svg>
                `;
            } else if (ex.icon === 'door') {
                svgMarkup = `
                    <svg width="40" height="70" viewBox="0 0 40 70">
                        <rect x="2" y="2" width="36" height="66" fill="#A1887F" stroke="#8D6E63" stroke-width="3" />
                        <circle cx="30" cy="35" r="3.5" fill="#FFD54F" />
                        <line x1="8" y1="2" x2="8" y2="68" stroke="#8D6E63" stroke-width="1" />
                    </svg>
                `;
            } else if (ex.icon === 'triangle-ruler') {
                svgMarkup = `
                    <svg width="60" height="60" viewBox="0 0 60 60">
                        <polygon points="10,50 50,50 10,10" fill="rgba(77, 150, 255, 0.4)" stroke="#4D96FF" stroke-width="3" />
                        <polygon points="17,43 37,43 17,23" fill="white" />
                        <!-- Tick marks -->
                        <line x1="10" y1="50" x2="10" y2="45" stroke="#4D96FF" stroke-width="1" />
                        <line x1="15" y1="50" x2="15" y2="47" stroke="#4D96FF" stroke-width="1" />
                        <line x1="20" y1="50" x2="20" y2="45" stroke="#4D96FF" stroke-width="1" />
                        <line x1="25" y1="50" x2="25" y2="47" stroke="#4D96FF" stroke-width="1" />
                        <line x1="30" y1="50" x2="30" y2="45" stroke="#4D96FF" stroke-width="1" />
                        <line x1="35" y1="50" x2="35" y2="47" stroke="#4D96FF" stroke-width="1" />
                        <line x1="40" y1="50" x2="40" y2="45" stroke="#4D96FF" stroke-width="1" />
                    </svg>
                `;
            } else if (ex.icon === 'hanger') {
                svgMarkup = `
                    <svg width="70" height="50" viewBox="0 0 70 50">
                        <!-- Hook -->
                        <path d="M 35 20 C 35 10, 42 10, 40 15 C 38 18, 35 20, 35 22" fill="none" stroke="#78909C" stroke-width="2.5" stroke-linecap="round" />
                        <!-- Triangle Frame -->
                        <polygon points="10,40 60,40 35,22" fill="none" stroke="#78909C" stroke-width="3" stroke-linejoin="round" />
                        <!-- Horizontal bar inside -->
                        <line x1="10" y1="40" x2="60" y2="40" stroke="#78909C" stroke-width="3" />
                    </svg>
                `;
            } else if (ex.icon === 'roof-triangle') {
                svgMarkup = `
                    <svg width="80" height="50" viewBox="0 0 80 50">
                        <!-- Roof -->
                        <polygon points="5,45 40,10 75,45" fill="#E57373" stroke="#C62828" stroke-width="3" />
                        <!-- Window inside -->
                        <circle cx="40" cy="30" r="8" fill="#FFF9C4" stroke="#FBC02D" stroke-width="1.5" />
                        <line x1="40" y1="22" x2="40" y2="38" stroke="#FBC02D" stroke-width="1" />
                        <line x1="32" y1="30" x2="48" y2="30" stroke="#FBC02D" stroke-width="1" />
                    </svg>
                `;
            } else if (ex.icon === 'wall-clock') {
                svgMarkup = `
                    <svg width="60" height="60" viewBox="0 0 60 60">
                        <circle cx="30" cy="30" r="25" fill="#FFF9C4" stroke="#FFB74D" stroke-width="4" />
                        <!-- Hands -->
                        <line x1="30" y1="30" x2="30" y2="15" stroke="#2E3A59" stroke-width="3.5" stroke-linecap="round" />
                        <line x1="30" y1="30" x2="42" y2="30" stroke="#2E3A59" stroke-width="2.5" stroke-linecap="round" />
                        <circle cx="30" cy="30" r="3.5" fill="#FF5E7E" />
                    </svg>
                `;
            } else if (ex.icon === 'wheel') {
                svgMarkup = `
                    <svg width="60" height="60" viewBox="0 0 60 60">
                        <circle cx="30" cy="30" r="25" fill="none" stroke="#424242" stroke-width="6" />
                        <circle cx="30" cy="30" r="6" fill="#B0BEC5" />
                        <!-- Spokes -->
                        <line x1="30" y1="5" x2="30" y2="55" stroke="#B0BEC5" stroke-width="2.5" />
                        <line x1="5" y1="30" x2="55" y2="30" stroke="#B0BEC5" stroke-width="2.5" />
                        <line x1="12" y1="12" x2="48" y2="48" stroke="#B0BEC5" stroke-width="2.5" />
                        <line x1="48" y1="12" x2="12" y2="48" stroke="#B0BEC5" stroke-width="2.5" />
                    </svg>
                `;
            } else if (ex.icon === 'coin') {
                svgMarkup = `
                    <svg width="60" height="60" viewBox="0 0 60 60">
                        <circle cx="30" cy="30" r="24" fill="#FFE082" stroke="#FFB300" stroke-width="3" />
                        <circle cx="30" cy="30" r="18" fill="none" stroke="#FFB300" stroke-width="1.5" stroke-dasharray="3,3" />
                        <text x="30" y="36" fill="#B7950B" font-family="Fredoka" font-size="16px" font-weight="bold" text-anchor="middle">Rp</text>
                    </svg>
                `;
            } else if (ex.icon === 'eraser') {
                svgMarkup = `
                    <svg width="70" height="40" viewBox="0 0 70 40">
                        <polygon points="5,35 50,35 65,5 20,5" fill="#4FC3F7" stroke="#0288D1" stroke-width="2" />
                        <polygon points="5,35 25,35 35,15 20,5" fill="#FF8E9E" opacity="0.8" />
                    </svg>
                `;
            } else if (ex.icon === 'cake-diamond') {
                svgMarkup = `
                    <svg width="60" height="50" viewBox="0 0 60 50">
                        <polygon points="5,45 45,45 55,5 15,5" fill="#FFAB91" stroke="#D84315" stroke-width="2.5" />
                        <circle cx="28" cy="25" r="4" fill="#D84315" />
                    </svg>
                `;
            } else if (ex.icon === 'batik-pattern') {
                svgMarkup = `
                    <svg width="60" height="60" viewBox="0 0 60 60">
                        <rect x="2" y="2" width="56" height="56" fill="#F5F5DC" rx="4" />
                        <polygon points="5,30 30,55 55,30 30,5" fill="none" stroke="#8D6E63" stroke-width="2" />
                        <polygon points="12,30 30,48 48,30 30,12" fill="#E6C280" opacity="0.6" />
                    </svg>
                `;
            } else if (ex.icon === 'handbag') {
                svgMarkup = `
                    <svg width="60" height="55" viewBox="0 0 60 55">
                        <!-- Handle -->
                        <path d="M 20 22 C 20 8, 40 8, 40 22" fill="none" stroke="#FF5E7E" stroke-width="3" />
                        <!-- Body (Trapezoid) -->
                        <polygon points="10,48 50,48 45,22 15,22" fill="#FF8E9E" stroke="#FF5E7E" stroke-width="3.5" stroke-linejoin="round" />
                    </svg>
                `;
            } else if (ex.icon === 'flowerpot') {
                svgMarkup = `
                    <svg width="60" height="55" viewBox="0 0 60 55">
                        <polygon points="12,50 48,50 55,18 5,18" fill="#FFCC80" stroke="#E67E22" stroke-width="3" />
                        <rect x="3" y="12" width="54" height="6" fill="#E67E22" rx="2" />
                    </svg>
                `;
            } else if (ex.icon === 'sailboat-bottom') {
                svgMarkup = `
                    <svg width="80" height="50" viewBox="0 0 80 50">
                        <!-- Sail (Triangles) -->
                        <polygon points="40,25 40,5 20,25" fill="#E3F2FD" stroke="#90CAF9" stroke-width="1.5" />
                        <polygon points="43,25 43,8 58,25" fill="#FFF59D" stroke="#FFF176" stroke-width="1.5" />
                        <line x1="41" y1="5" x2="41" y2="40" stroke="#78909C" stroke-width="2.5" />
                        <!-- Boat base (Trapezoid) -->
                        <polygon points="15,42 65,42 75,25 5,25" fill="#A1887F" stroke="#8D6E63" stroke-width="3" />
                    </svg>
                `;
            }

            card.innerHTML = `
                ${svgMarkup}
                <span>${ex.name}</span>
            `;
            container.appendChild(card);
        });
    }
}

// Bind to window to allow app.js triggering
document.addEventListener('DOMContentLoaded', () => {
    window.learningModule = new ShapeLearningModule();
});

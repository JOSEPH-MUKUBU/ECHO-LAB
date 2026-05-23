/**
 * ECHO-LAB Main Application Logic
 * Wires UI with engine, handles animations and interactions
 */

import './style.css';
import './style2.css';
import './style3.css';
import { foleyDatabase, categoryInfo } from './data/foley-database.js';
import { analyzeScene } from './engine/analyzer.js';
import { getRecommendations, generateRecipe } from './engine/recommender.js';

// ---- DOM Elements ----
const els = {
    // Navigation
    navPills: document.querySelectorAll('.nav-pill'),
    sections: document.querySelectorAll('.section'),

    // Input Panel
    sceneInput: document.getElementById('scene-input'),
    charCount: document.getElementById('char-count'),
    analyzeBtn: document.getElementById('analyze-btn'),
    demoBtns: document.querySelectorAll('.demo-btn'),

    // Results Panel
    resultsPanel: document.getElementById('results-panel'),
    resultsDesc: document.getElementById('results-desc'),
    analysisSummary: document.getElementById('analysis-summary'),
    detectedConcepts: document.getElementById('detected-concepts'),
    soundLayers: document.getElementById('sound-layers'),
    recommendations: document.getElementById('recommendations'),

    // Recipe Panel
    recipeSection: document.getElementById('recipe-section'),
    recipeContent: document.getElementById('recipe-content'),

    // Database Panel
    dbSearch: document.getElementById('db-search'),
    dbFilters: document.getElementById('db-filters'),
    dbGrid: document.getElementById('db-grid'),
    dbStats: document.getElementById('db-stats'),

    // Canvas
    waveformCanvas: document.getElementById('waveform-canvas'),
    particleCanvas: document.getElementById('particle-canvas')
};

// ---- State ----
const state = {
    isAnalyzing: false,
    currentScene: '',
    dbFilter: 'all',
    dbSearchTerm: ''
};

// ---- Initialization ----
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initInputPanel();
    initDatabase();
    initCanvasAnimations();
});

// ---- Navigation ----
function initNavigation() {
    els.navPills.forEach(pill => {
        pill.addEventListener('click', () => {
            // Update pills
            els.navPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');

            // Update sections
            const targetId = pill.getAttribute('data-section');
            els.sections.forEach(s => {
                if (s.id === targetId) {
                    s.classList.add('active-section');
                    // Trigger animations
                    s.style.animation = 'none';
                    s.offsetHeight; /* trigger reflow */
                    s.style.animation = 'fadeIn 0.4s ease';
                } else {
                    s.classList.remove('active-section');
                }
            });

            // Special logic for database tab
            if (targetId === 'database') {
                renderDatabase();
            }
        });
    });
}

// ---- Input & Analysis Flow ----
function initInputPanel() {
    // Input handling
    els.sceneInput.addEventListener('input', (e) => {
        const val = e.target.value;
        state.currentScene = val;
        els.charCount.textContent = val.length;
        els.analyzeBtn.disabled = val.trim().length < 5 || state.isAnalyzing;

        // Simulate waveform activity
        if (val.length > 0) waveformIntensity = 0.8;
    });

    // Demo buttons
    els.demoBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const sceneText = btn.getAttribute('data-scene');
            els.sceneInput.value = sceneText;

            // Focus effect
            els.sceneInput.focus();
            els.sceneInput.classList.add('highlight');
            setTimeout(() => els.sceneInput.classList.remove('highlight'), 500);

            // Dispatch input event to update state and btn
            els.sceneInput.dispatchEvent(new Event('input'));

            // Smooth scroll to analyzer
            els.analyzeBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    });

    // Analyze button
    els.analyzeBtn.addEventListener('click', handleAnalysis);
}

let analyzerTimeout;
let recipeTimeout;

async function handleAnalysis() {
    if (state.isAnalyzing || !state.currentScene) return;

    // UI State: Loading
    state.isAnalyzing = true;
    els.analyzeBtn.classList.add('loading');
    els.analyzeBtn.disabled = true;

    // Clear previous results
    els.recommendations.innerHTML = '';
    els.analysisSummary.classList.add('hidden');
    els.recipeSection.classList.add('hidden');
    els.resultsDesc.textContent = "Analyse sémantique en cours...";

    // Scroll to results
    els.resultsPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });

    clearTimeout(analyzerTimeout);
    clearTimeout(recipeTimeout);

    // Fake delay for dramatic effect
    analyzerTimeout = setTimeout(() => {
        runAnalysisEngine();
    }, 1200);
}

function runAnalysisEngine() {
    const text = state.currentScene;

    // 1. Analyze text (NLP, Semantics)
    const analysis = analyzeScene(text);

    if (analysis.expandedTokens.length === 0) {
        els.resultsDesc.textContent = "Aucun concept sonore détecté. Essayez de décrire des actions, des matériaux ou l'environnement.";
        state.isAnalyzing = false;
        els.analyzeBtn.classList.remove('loading');
        els.analyzeBtn.disabled = false;
        return;
    }

    // 2. Render analysis summary
    renderAnalysisSummary(analysis);

    // 3. Get recommendations (TF-IDF + Cosine)
    const recommendations = getRecommendations(analysis);

    // Update desc
    els.resultsDesc.innerHTML = `Trouvé <b>${recommendations.length}</b> bruitages optimaux pour cette scène`;

    // 4. Render recommendations
    if (recommendations.length > 0) {
        renderRecommendations(recommendations);

        // 5. Generate and render recipe
        recipeTimeout = setTimeout(() => {
            const recipe = generateRecipe(recommendations, analysis);
            renderRecipe(recipe);
        }, 600 + (recommendations.length * 150));
    } else {
        els.recommendations.innerHTML = `
      <div class="panel" style="text-align: center; padding: 3rem 1rem;">
        <div style="font-size: 3rem; margin-bottom: 1rem;">?</div>
        <h3>Aucun objet Foley parfait trouvé</h3>
        <p style="color: var(--text-secondary); margin-top: 0.5rem;">Notre IA n'a pas trouvé de correspondance exacte. Essayez d'utiliser des termes plus descriptifs (ex: "verre", "craquement", "liquide").</p>
      </div>`;
    }

    // Reset btn state
    state.isAnalyzing = false;
    els.analyzeBtn.classList.remove('loading');
    els.analyzeBtn.disabled = false;
}

// ---- Render Functions ----

function renderAnalysisSummary(analysis) {
    els.analysisSummary.classList.remove('hidden');

    // Render concepts
    els.detectedConcepts.innerHTML = '';
    // Take top concepts
    const topConcepts = analysis.expandedTokens.slice(0, 8);

    topConcepts.forEach((concept, index) => {
        const el = document.createElement('span');
        el.className = `concept-tag ${index < 2 ? 'high' : (index < 5 ? 'medium' : 'low')}`;
        el.textContent = concept;
        el.style.animationDelay = `${index * 0.05}s`;
        els.detectedConcepts.appendChild(el);
    });

    if (analysis.expandedTokens.length > 8) {
        const el = document.createElement('span');
        el.className = 'concept-tag low';
        el.textContent = `+${analysis.expandedTokens.length - 8} autres`;
        els.detectedConcepts.appendChild(el);
    }

    // Render layers
    els.soundLayers.innerHTML = '';
    analysis.layers.slice(0, 4).forEach((layer, index) => {
        const el = document.createElement('div');
        el.className = 'sound-layer';
        el.style.animationDelay = `${(topConcepts.length * 0.05) + (index * 0.1)}s`;

        el.innerHTML = `
      <span class="layer-icon">${layer.icon}</span>
      <span class="layer-name">Couche: ${layer.name}</span>
      <span class="layer-count">${layer.matchCount} mots-clés</span>
    `;

        els.soundLayers.appendChild(el);
    });
}

function renderRecommendations(recommendations) {
    els.recommendations.innerHTML = '';

    recommendations.forEach((rec, index) => {
        const el = document.createElement('div');
        el.className = `rec-card rank-${rec.rank}`;
        el.style.animationDelay = `${index * 0.15}s`;

        const diffDots = Array(3).fill(0).map((_, i) =>
            `<div class="difficulty-dot ${i < rec.difficulty ? 'filled' : ''}"></div>`
        ).join('');

        // Confidence color formatting
        let confColor = 'var(--gradient-btn)';
        if (rec.confidence < 50) confColor = 'linear-gradient(90deg, #f59e0b, #ef4444)';
        else if (rec.confidence < 75) confColor = 'linear-gradient(90deg, #00f0ff, #3b82f6)';
        else confColor = 'linear-gradient(90deg, #10b981, #00f0ff)';

        el.innerHTML = `
      <div class="rec-header">
        <div class="rec-rank rank-${rec.rank}">#${rec.rank} Match</div>
        <div class="rec-confidence" title="Score de confiance: ${rec.confidence}%">
          <span>${rec.confidence}%</span>
          <div class="confidence-bar">
            <div class="confidence-fill" style="width: 0%; background: ${confColor}"></div>
          </div>
        </div>
      </div>
      
      <div class="rec-body">
        
        <div class="rec-info">
          <h4>${rec.soundName}</h4>
          <div class="rec-object-label">Objet: ${rec.objectName}</div>
          <p class="rec-action">${rec.action}</p>
          
          <div class="rec-meta">
            <div class="rec-meta-item">
              <span>Catégorie: ${categoryInfo[rec.category]?.name || rec.category}</span>
            </div>
            <div class="rec-meta-item" title="Difficulté de réalisation (1-3)">
              <span>Exécution:</span>
              <div class="difficulty-dots">${diffDots}</div>
            </div>
            <div class="rec-meta-item">
              <span>Réalisme: ${rec.realism}/10</span>
            </div>
          </div>
        </div>
      </div>
    `;

        els.recommendations.appendChild(el);

        // Animate confidence bar after insertion
        setTimeout(() => {
            const fillLine = el.querySelector('.confidence-fill');
            if (fillLine) fillLine.style.width = `${rec.confidence}%`;
        }, 100);
    });
}

function renderRecipe(recipe) {
    if (!recipe) return;

    els.recipeSection.classList.remove('hidden');
    els.recipeContent.innerHTML = '';

    // Add recipe metadata
    const metaEl = document.createElement('div');
    metaEl.className = 'recipe-meta';
    metaEl.style.display = 'flex';
    metaEl.style.gap = '16px';
    metaEl.style.marginBottom = '16px';
    metaEl.style.fontSize = '0.85rem';
    metaEl.style.color = 'var(--text-secondary)';
    metaEl.innerHTML = `
    <span>Temps estimé: ${recipe.estimatedTime}</span>
    <span>Difficulté globale: ${recipe.totalDifficulty}/3</span>
  `;
    els.recipeContent.appendChild(metaEl);

    // Render steps
    recipe.steps.forEach((step, index) => {
        const el = document.createElement('div');
        el.className = 'recipe-step';
        el.style.animationDelay = `${index * 0.15}s`;

        el.innerHTML = `
      <div class="recipe-step-num">${index + 1}</div>
      <div class="recipe-step-content">
        <h5>${step.title}</h5>
        <p>${step.description}</p>
      </div>
    `;
        els.recipeContent.appendChild(el);
    });

    // Render objects list
    if (recipe.objectsList.length > 0) {
        const objectsEl = document.createElement('div');
        objectsEl.className = 'recipe-objects-list';
        objectsEl.style.animationDelay = `${recipe.steps.length * 0.15}s`;

        const items = recipe.objectsList.map(obj => `<li>${obj}</li>`).join('');

        objectsEl.innerHTML = `
      <h4>Objets à réunir :</h4>
      <ul>${items}</ul>
    `;
        els.recipeContent.appendChild(objectsEl);
    }
}

// ---- Database Explorer ----

function initDatabase() {
    // Render filters
    els.dbFilters.innerHTML = '<button class="filter-btn active" data-cat="all">Tout</button>';

    Object.entries(categoryInfo).forEach(([key, info]) => {
        const btn = document.createElement('button');
        btn.className = 'filter-btn';
        btn.setAttribute('data-cat', key);
        btn.innerHTML = `${info.name}`;
        els.dbFilters.appendChild(btn);
    });

    // Event listeners
    els.dbFilters.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            els.dbFilters.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            state.dbFilter = e.target.getAttribute('data-cat');
            renderDatabase();
        });
    });

    els.dbSearch.addEventListener('input', (e) => {
        state.dbSearchTerm = e.target.value.toLowerCase();
        renderDatabase();
    });

    // Render initial db and stats
    renderDatabase();
    renderDbStats();
}

function renderDatabase() {
    els.dbGrid.innerHTML = '';

    const filtered = foleyDatabase.filter(entry => {
        // Filter by category
        const matchCat = state.dbFilter === 'all' || entry.category === state.dbFilter;

        // Filter by search
        if (!matchCat) return false;
        if (state.dbSearchTerm === '') return true;

        const s = state.dbSearchTerm;
        return entry.soundName.toLowerCase().includes(s) ||
            entry.objectName.toLowerCase().includes(s) ||
            entry.action.toLowerCase().includes(s) ||
            entry.sceneKeywords.some(k => k.toLowerCase().includes(s));
    });

    if (filtered.length === 0) {
        els.dbGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 2rem; color: var(--text-secondary);">Aucun objet ne correspond à votre recherche.</div>';
        return;
    }

    filtered.forEach(entry => {
        const el = document.createElement('div');
        el.className = 'db-card';

        const cat = categoryInfo[entry.category];
        const keywords = entry.sceneKeywords.slice(0, 5).map(k => `<span class="db-keyword">${k}</span>`).join('');
        const more = entry.sceneKeywords.length > 5 ? `<span class="db-keyword" style="background:transparent;border:none">+${entry.sceneKeywords.length - 5}</span>` : '';

        el.innerHTML = `
      <div class="db-card-header">
        <div>
          <div class="db-card-title">${entry.soundName}</div>
          <div class="db-card-category" style="color: ${cat?.color || 'var(--accent-purple)'}">${cat?.name || entry.category}</div>
        </div>
      </div>
      <div><span style="color: var(--accent-cyan); font-size: 0.8rem; font-weight: 600;">Objet:</span> <span style="font-size: 0.85rem;">${entry.objectName}</span></div>
      <p class="db-card-action">${entry.action}</p>
      <div class="db-card-keywords">${keywords}${more}</div>
    `;

        els.dbGrid.appendChild(el);
    });
}

function renderDbStats() {
    const totalSounds = foleyDatabase.length;
    const categoriesCount = Object.keys(categoryInfo).length;

    // Count unique keywords
    const allKeywords = new Set();
    foleyDatabase.forEach(entry => entry.sceneKeywords.forEach(k => allKeywords.add(k)));
    const keywordsCount = allKeywords.size;

    els.dbStats.innerHTML = `
    <div class="db-stat">
      <div class="db-stat-value">${totalSounds}</div>
      <div class="db-stat-label">Sons Bruités</div>
    </div>
    <div class="db-stat">
      <div class="db-stat-value">${categoriesCount}</div>
      <div class="db-stat-label">Catégories</div>
    </div>
    <div class="db-stat">
      <div class="db-stat-value">${keywordsCount}</div>
      <div class="db-stat-label">Concepts Analysés</div>
    </div>
  `;
}

// ---- Canvas Animations ----

let waveformIntensity = 0;

function initCanvasAnimations() {
    initParticles();
    initWaveform();

    // Listen for mousemove for particle interaction
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
}

// Global mouse object
const mouse = { x: null, y: null, radius: 100 };

function initParticles() {
    const canvas = els.particleCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let particlesArray = [];

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', resize);
    resize();

    class Particle {
        constructor(x, y, dx, dy, size, color) {
            this.x = x;
            this.y = y;
            this.dx = dx;
            this.dy = dy;
            this.size = size;
            this.color = color;
            this.baseX = x;
            this.baseY = y;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
            ctx.fillStyle = this.color;
            ctx.fill();
        }

        update() {
            if (this.x > canvas.width || this.x < 0) this.dx = -this.dx;
            if (this.y > canvas.height || this.y < 0) this.dy = -this.dy;

            // Mouse interaction
            if (mouse.x) {
                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < mouse.radius) {
                    const forceDirX = dx / distance;
                    const forceDirY = dy / distance;
                    const maxDistance = mouse.radius;
                    const force = (maxDistance - distance) / maxDistance;
                    const dirX = forceDirX * force * 5;
                    const dirY = forceDirY * force * 5;

                    this.x -= dirX;
                    this.y -= dirY;
                } else {
                    // Return to flow
                    if (this.x !== this.baseX) {
                        let dx = this.x - this.baseX;
                        this.x -= dx / 100;
                    }
                    if (this.y !== this.baseY) {
                        let dy = this.y - this.baseY;
                        this.y -= dy / 100;
                    }
                }
            }

            this.x += this.dx;
            this.y += this.dy;
            this.draw();
        }
    }

    function init() {
        particlesArray = [];
        const numberOfParticles = (canvas.width * canvas.height) / 8000;
        const colors = ['rgba(0, 240, 255, 0.4)', 'rgba(139, 92, 246, 0.4)', 'rgba(236, 72, 153, 0.4)'];

        for (let i = 0; i < numberOfParticles; i++) {
            let size = (Math.random() * 2) + 0.5;
            let x = (Math.random() * ((innerWidth - size * 2) - (size * 2)) + size * 2);
            let y = (Math.random() * ((innerHeight - size * 2) - (size * 2)) + size * 2);
            let dx = (Math.random() - 0.5) * 0.5;
            let dy = (Math.random() - 0.5) * 0.5;
            let color = colors[Math.floor(Math.random() * colors.length)];

            particlesArray.push(new Particle(x, y, dx, dy, size, color));
        }
    }

    function animate() {
        requestAnimationFrame(animate);
        ctx.clearRect(0, 0, innerWidth, innerHeight);

        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
        }
    }

    init();
    animate();
}

function initWaveform() {
    const canvas = els.waveformCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    function resize() {
        const parent = canvas.parentElement;
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
    }

    window.addEventListener('resize', resize);
    resize();

    let time = 0;

    function animate() {
        requestAnimationFrame(animate);

        // Decay intensity naturally
        if (waveformIntensity > 0.05) {
            waveformIntensity *= 0.95;
        } else {
            waveformIntensity = 0.05; // Base idle value
        }

        // Bump intensity somewhat during analysis
        if (state.isAnalyzing) {
            waveformIntensity = Math.max(waveformIntensity, 0.6 + Math.random() * 0.4);
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Fill background
        ctx.fillStyle = 'transparent';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const centerY = canvas.height / 2;
        const lines = 64;
        const gap = canvas.width / lines;

        // Create gradient
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
        gradient.addColorStop(0, '#00f0ff');
        gradient.addColorStop(0.5, '#8b5cf6');
        gradient.addColorStop(1, '#ec4899');

        ctx.beginPath();
        ctx.strokeStyle = gradient;
        ctx.lineWidth = gap * 0.6;
        ctx.lineCap = 'round';

        for (let i = 0; i < lines; i++) {
            const x = i * gap + (gap / 2);

            // Compute noise based on position and time
            const dx = (i / lines) - 0.5;
            const gaussian = Math.exp(-(dx * dx) * 10); // Bell curve

            let noise = (Math.sin(i * 0.5 + time) * 0.5 + 0.5) * Math.sin(time * 2 + i * 0.1);

            // Random jitter depending on intensity
            let jitter = (Math.random() * 2 - 1) * waveformIntensity;

            let amplitude = 5 + (noise + jitter) * (canvas.height * 0.4) * waveformIntensity * gaussian;

            ctx.moveTo(x, centerY - amplitude);
            ctx.lineTo(x, centerY + amplitude);
        }

        ctx.stroke();

        time += (0.05 + waveformIntensity * 0.2); // Faster when intense
    }

    animate();
}

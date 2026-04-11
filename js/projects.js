// Project Data Loading and Card Rendering

// ── Inline project data (avoids fetch/CORS issues when opened as a local file) ──
const PROJECT_DATA = [
  {
    id: "self-healing-auditor",
    title: "Self-Healing Security Auditor",
    description: "AI-powered security vulnerability detection and automated remediation using LangGraph's Reflection Pattern.",
    technologies: ["Python", "LangGraph", "NVIDIA NIM", "FastAPI", "Pydantic", "Multi-Agent System"],
    category: "Generative AI",
    startDate: "2025-12",
    endDate: "2026-01",
    githubUrl: "https://github.com/AmS4305/self-healing-auditor",
    liveUrl: null, kaggleUrl: null, paperUrl: null,
    featured: true
  },
  {
    id: "legal-document-navigator",
    title: "Legal Document Navigator",
    description: "RAG-Powered Q&A System for legal document search using Sentence Transformers, ChromaDB, and LangChain.",
    technologies: ["Python", "RAG", "LangChain", "ChromaDB", "Sentence Transformers", "FastAPI", "NVIDIA Llama 3.1"],
    category: "NLP",
    startDate: "2025-08",
    endDate: "2025-09",
    githubUrl: "https://github.com/AmS4305/legal-document-navigator",
    liveUrl: null, kaggleUrl: null, paperUrl: null,
    featured: true
  },
  {
    id: "alzheimers-detection",
    title: "Alzheimer's Disease Detection",
    description: "Deep Learning and Ensemble Models for Alzheimer's Disease Detection using MRI images.",
    technologies: ["Python", "Deep Learning", "CNN", "Transfer Learning", "Medical Imaging", "TensorFlow"],
    category: "Computer Vision",
    startDate: null, endDate: null,
    githubUrl: "https://github.com/AmS4305/alzheimers-detection",
    kaggleUrl: "https://www.kaggle.com/amish4305",
    liveUrl: null, paperUrl: null,
    featured: true
  },
  {
    id: "brain-tumor-detection",
    title: "Brain Tumor Detection",
    description: "Deep Learning and Ensemble Models for Brain Tumor Detection from MRI scans. Received IEEE Best Paper Award.",
    technologies: ["Python", "Deep Learning", "CNN", "Ensemble Methods", "Medical Imaging", "TensorFlow"],
    category: "Computer Vision",
    startDate: null, endDate: null,
    githubUrl: null,
    kaggleUrl: "https://www.kaggle.com/amish4305",
    paperUrl: "https://ieeexplore.ieee.org/document/10947808",
    liveUrl: null,
    featured: true, publication: true
  },
  {
    id: "smartphone-recommendation",
    title: "Smartphone Recommendation System",
    description: "AI-powered Samsung smartphone price predictor and recommendation engine built with ML and cosine similarity.",
    technologies: ["Python", "scikit-learn", "Streamlit", "KMeans", "GradientBoosting", "Machine Learning"],
    category: "Machine Learning",
    startDate: null, endDate: null,
    githubUrl: "https://github.com/AmS4305/smartphone-recommendation",
    liveUrl: "https://samsung-smartphone-recommendation-bbsqhtjniwz6nsthzel54v.streamlit.app/",
    kaggleUrl: null, paperUrl: null,
    featured: false
  }
];

// ── SVG illustrations per category (replaces missing images) ──────────────────
const CARD_ILLUSTRATIONS = {
  "Generative AI": `
    <svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="g-genai" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#110D1F"/>
          <stop offset="100%" stop-color="#150A2E"/>
        </linearGradient>
        <filter id="glow-genai"><feGaussianBlur stdDeviation="3" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <rect width="400" height="180" fill="url(#g-genai)"/>
      <!-- Brain outline -->
      <ellipse cx="200" cy="90" rx="55" ry="45" fill="none" stroke="#6D28D9" stroke-width="1.5" opacity="0.5"/>
      <ellipse cx="200" cy="90" rx="38" ry="30" fill="none" stroke="#8B5CF6" stroke-width="1" opacity="0.4"/>
      <!-- Neural nodes -->
      <circle cx="145" cy="70" r="5" fill="#A78BFA" filter="url(#glow-genai)"/>
      <circle cx="255" cy="70" r="5" fill="#A78BFA" filter="url(#glow-genai)"/>
      <circle cx="200" cy="55" r="5" fill="#8B5CF6" filter="url(#glow-genai)"/>
      <circle cx="200" cy="125" r="5" fill="#8B5CF6" filter="url(#glow-genai)"/>
      <circle cx="145" cy="110" r="5" fill="#A78BFA" filter="url(#glow-genai)"/>
      <circle cx="255" cy="110" r="5" fill="#A78BFA" filter="url(#glow-genai)"/>
      <!-- Connections -->
      <line x1="145" y1="70" x2="200" y2="55" stroke="#6D28D9" stroke-width="1" opacity="0.7"/>
      <line x1="255" y1="70" x2="200" y2="55" stroke="#6D28D9" stroke-width="1" opacity="0.7"/>
      <line x1="145" y1="70" x2="145" y2="110" stroke="#6D28D9" stroke-width="1" opacity="0.7"/>
      <line x1="255" y1="70" x2="255" y2="110" stroke="#6D28D9" stroke-width="1" opacity="0.7"/>
      <line x1="145" y1="110" x2="200" y2="125" stroke="#6D28D9" stroke-width="1" opacity="0.7"/>
      <line x1="255" y1="110" x2="200" y2="125" stroke="#6D28D9" stroke-width="1" opacity="0.7"/>
      <line x1="145" y1="70" x2="255" y2="110" stroke="#A78BFA" stroke-width="0.8" opacity="0.4"/>
      <line x1="255" y1="70" x2="145" y2="110" stroke="#A78BFA" stroke-width="0.8" opacity="0.4"/>
      <!-- Floating code symbols -->
      <text x="50" y="50" font-family="monospace" font-size="11" fill="#8B5CF6" opacity="0.5">&lt;AI&gt;</text>
      <text x="310" y="140" font-family="monospace" font-size="11" fill="#8B5CF6" opacity="0.5">LLM</text>
      <text x="60" y="140" font-family="monospace" font-size="10" fill="#A78BFA" opacity="0.4">RAG</text>
      <text x="300" y="50" font-family="monospace" font-size="10" fill="#A78BFA" opacity="0.4">NIM</text>
    </svg>`,

  "NLP": `
    <svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="g-nlp" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#110D1F"/>
          <stop offset="100%" stop-color="#150A2E"/>
        </linearGradient>
      </defs>
      <rect width="400" height="180" fill="url(#g-nlp)"/>
      <!-- Document lines -->
      <rect x="80" y="40" width="100" height="8" rx="4" fill="#6D28D9" opacity="0.6"/>
      <rect x="80" y="56" width="80" height="6" rx="3" fill="#8B5CF6" opacity="0.4"/>
      <rect x="80" y="70" width="90" height="6" rx="3" fill="#8B5CF6" opacity="0.4"/>
      <rect x="80" y="84" width="70" height="6" rx="3" fill="#8B5CF6" opacity="0.3"/>
      <rect x="80" y="98" width="85" height="6" rx="3" fill="#8B5CF6" opacity="0.4"/>
      <rect x="80" y="112" width="60" height="6" rx="3" fill="#8B5CF6" opacity="0.3"/>
      <!-- Arrow -->
      <path d="M200 90 L240 90" stroke="#A78BFA" stroke-width="2" marker-end="url(#arr)"/>
      <defs><marker id="arr" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
        <path d="M0,0 L6,3 L0,6 Z" fill="#A78BFA"/>
      </marker></defs>
      <!-- Embedding vectors -->
      <rect x="255" y="45" width="65" height="10" rx="3" fill="#6D28D9" opacity="0.7"/>
      <rect x="255" y="62" width="50" height="10" rx="3" fill="#8B5CF6" opacity="0.6"/>
      <rect x="255" y="79" width="70" height="10" rx="3" fill="#A78BFA" opacity="0.5"/>
      <rect x="255" y="96" width="45" height="10" rx="3" fill="#6D28D9" opacity="0.7"/>
      <rect x="255" y="113" width="60" height="10" rx="3" fill="#8B5CF6" opacity="0.6"/>
      <!-- Label -->
      <text x="255" y="140" font-family="monospace" font-size="9" fill="#A78BFA" opacity="0.6">embeddings</text>
      <text x="80" y="140" font-family="monospace" font-size="9" fill="#8B5CF6" opacity="0.5">documents</text>
    </svg>`,

  "Computer Vision": `
    <svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="g-cv" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#110D1F"/>
          <stop offset="100%" stop-color="#1A0A35"/>
        </linearGradient>
        <filter id="glow-cv"><feGaussianBlur stdDeviation="4" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <rect width="400" height="180" fill="url(#g-cv)"/>
      <!-- MRI scan frame -->
      <rect x="130" y="25" width="140" height="130" rx="8" fill="none" stroke="#6D28D9" stroke-width="1.5" opacity="0.6"/>
      <!-- Scan lines -->
      <rect x="140" y="35" width="120" height="110" rx="4" fill="#110D1F" opacity="0.8"/>
      <!-- Brain silhouette (simplified) -->
      <ellipse cx="200" cy="90" rx="42" ry="38" fill="#110D1F" stroke="#8B5CF6" stroke-width="1" opacity="0.7"/>
      <path d="M175 72 Q185 60 200 65 Q215 60 225 72 Q235 85 225 100 Q215 115 200 115 Q185 115 175 100 Q165 85 175 72Z"
            fill="#1E0A3C" stroke="#A78BFA" stroke-width="1" opacity="0.8"/>
      <!-- Scan line animation hint -->
      <line x1="140" y1="90" x2="260" y2="90" stroke="#A78BFA" stroke-width="1.5" opacity="0.5" stroke-dasharray="4 3"/>
      <!-- Corner brackets -->
      <path d="M148 43 L148 35 L156 35" stroke="#A78BFA" stroke-width="2" fill="none"/>
      <path d="M244 43 L244 35 L236 35" stroke="#A78BFA" stroke-width="2" fill="none"/>
      <path d="M148 137 L148 145 L156 145" stroke="#A78BFA" stroke-width="2" fill="none"/>
      <path d="M244 137 L244 145 L236 145" stroke="#A78BFA" stroke-width="2" fill="none"/>
      <!-- Labels -->
      <text x="50" y="85" font-family="monospace" font-size="9" fill="#8B5CF6" opacity="0.5">CNN</text>
      <text x="310" y="85" font-family="monospace" font-size="9" fill="#8B5CF6" opacity="0.5">98.2%</text>
    </svg>`,

  "Machine Learning": `
    <svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="g-ml" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#110D1F"/>
          <stop offset="100%" stop-color="#110D1F"/>
        </linearGradient>
      </defs>
      <rect width="400" height="180" fill="url(#g-ml)"/>
      <!-- Scatter plot dots -->
      <circle cx="100" cy="130" r="4" fill="#A78BFA" opacity="0.8"/>
      <circle cx="120" cy="110" r="4" fill="#A78BFA" opacity="0.8"/>
      <circle cx="140" cy="100" r="4" fill="#8B5CF6" opacity="0.8"/>
      <circle cx="155" cy="85"  r="4" fill="#8B5CF6" opacity="0.8"/>
      <circle cx="170" cy="75"  r="4" fill="#6D28D9" opacity="0.9"/>
      <circle cx="190" cy="65"  r="4" fill="#6D28D9" opacity="0.9"/>
      <circle cx="210" cy="55"  r="4" fill="#6D28D9" opacity="0.9"/>
      <circle cx="230" cy="50"  r="4" fill="#8B5CF6" opacity="0.8"/>
      <circle cx="250" cy="45"  r="4" fill="#A78BFA" opacity="0.8"/>
      <circle cx="270" cy="40"  r="4" fill="#A78BFA" opacity="0.8"/>
      <!-- Cluster 2 -->
      <circle cx="110" cy="60"  r="3" fill="#A78BFA" opacity="0.5"/>
      <circle cx="130" cy="55"  r="3" fill="#A78BFA" opacity="0.5"/>
      <circle cx="150" cy="50"  r="3" fill="#8B5CF6" opacity="0.5"/>
      <!-- Trend line -->
      <line x1="90" y1="140" x2="290" y2="30" stroke="#6D28D9" stroke-width="2" opacity="0.6" stroke-dasharray="6 3"/>
      <!-- Axes -->
      <line x1="80" y1="145" x2="300" y2="145" stroke="#8B5CF6" stroke-width="1" opacity="0.4"/>
      <line x1="80" y1="145" x2="80"  y2="25"  stroke="#8B5CF6" stroke-width="1" opacity="0.4"/>
      <!-- Labels -->
      <text x="290" y="158" font-family="monospace" font-size="9" fill="#8B5CF6" opacity="0.5">price</text>
      <text x="30"  y="90"  font-family="monospace" font-size="9" fill="#8B5CF6" opacity="0.5" transform="rotate(-90,30,90)">score</text>
      <text x="150" y="170" font-family="monospace" font-size="9" fill="#A78BFA" opacity="0.5">GradientBoosting</text>
    </svg>`
};

function getIllustration(category) {
  return CARD_ILLUSTRATIONS[category] || CARD_ILLUSTRATIONS["Generative AI"];
}

// ── Icon helpers ──────────────────────────────────────────────────────────────
function githubIconSVG() {
  return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>`;
}

function kaggleIconSVG() {
  return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.825 23.859c-.022.092-.117.141-.281.141h-3.139c-.187 0-.351-.082-.492-.248l-5.178-6.589-1.448 1.374v5.111c0 .235-.117.352-.351.352H5.505c-.236 0-.354-.117-.354-.352V.353c0-.233.118-.353.354-.353h2.431c.234 0 .351.12.351.353v14.343l6.203-6.272c.165-.165.33-.246.495-.246h3.239c.144 0 .236.06.285.18.046.149.034.255-.036.315l-6.555 6.344 6.836 8.507c.095.104.117.208.07.358"/></svg>`;
}

function paperIconSVG() {
  return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>`;
}

function externalLinkSVG() {
  return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 19H5V5h7V3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/></svg>`;
}

function formatDate(dateStr) {
  if (!dateStr) return null;
  const [year, month] = dateStr.split('-');
  return new Date(parseInt(year), parseInt(month) - 1)
    .toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

function buildDateRange(startDate, endDate) {
  const start = formatDate(startDate);
  const end   = formatDate(endDate);
  if (start && end) return `${start} – ${end}`;
  if (start) return `${start} – Present`;
  return null;
}

// ── Card builder ──────────────────────────────────────────────────────────────
function buildProjectCard(project) {
  const dateRange  = buildDateRange(project.startDate, project.endDate);
  const dateHTML   = dateRange ? `<span class="project-date">${dateRange}</span>` : '';
  const catSlug    = project.category.toLowerCase().replace(/\s+/g, '-');
  const categoryHTML = `<span class="project-category project-category--${catSlug}">${project.category}</span>`;

  const techTags = project.technologies
    .map(t => `<span class="project-tech-tag">${t}</span>`).join('');

  const githubBtn = project.githubUrl
    ? `<a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="project-link project-link--github" aria-label="View ${project.title} on GitHub">${githubIconSVG()}<span>GitHub</span></a>` : '';
  const kaggleBtn = project.kaggleUrl
    ? `<a href="${project.kaggleUrl}" target="_blank" rel="noopener noreferrer" class="project-link project-link--kaggle" aria-label="View ${project.title} on Kaggle">${kaggleIconSVG()}<span>Kaggle</span></a>` : '';
  const paperBtn  = project.paperUrl
    ? `<a href="${project.paperUrl}" target="_blank" rel="noopener noreferrer" class="project-link project-link--paper" aria-label="Read paper for ${project.title}">${paperIconSVG()}<span>Paper</span></a>` : '';
  const liveBtn   = project.liveUrl
    ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="project-link project-link--live" aria-label="Live demo of ${project.title}">${externalLinkSVG()}<span>Live Demo</span></a>` : '';

  const linksHTML = (githubBtn || kaggleBtn || paperBtn || liveBtn)
    ? `<div class="project-links">${githubBtn}${kaggleBtn}${paperBtn}${liveBtn}</div>` : '';

  const pubBadge = project.publication
    ? `<span class="project-publication-badge" title="Published Research"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="12" height="12"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>IEEE Published</span>` : '';

  return `
    <article class="project-card animate-project-card" aria-label="${project.title} project">
      <div class="project-card-image-wrapper">
        ${getIllustration(project.category)}
        <div class="project-card-overlay" aria-hidden="true"></div>
      </div>
      <div class="project-card-body">
        <div class="project-card-meta">${categoryHTML}${dateHTML}${pubBadge}</div>
        <h3 class="project-card-title">${project.title}</h3>
        <p class="project-card-description">${project.description}</p>
        <div class="project-tech-tags">${techTags}</div>
        ${linksHTML}
      </div>
    </article>`;
}

// ── Init ──────────────────────────────────────────────────────────────────────
function initProjects() {
  const container = document.getElementById('projects-container');
  if (!container) return;

  container.innerHTML = PROJECT_DATA.map(buildProjectCard).join('');
  observeProjectCards();
}

function observeProjectCards() {
  const cards = document.querySelectorAll('.animate-project-card');
  if (!cards.length) return;

  if (!('IntersectionObserver' in window)) {
    cards.forEach(c => c.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  cards.forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.08}s`;
    observer.observe(card);
  });
}

window.initProjects = initProjects;
function getIllustration(category) {
  return CARD_ILLUSTRATIONS[category] || CARD_ILLUSTRATIONS["Generative AI"];
}

// ── Icon helpers ──────────────────────────────────────────────────────────────
function githubIconSVG() {
  return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>`;
}

function kaggleIconSVG() {
  return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.825 23.859c-.022.092-.117.141-.281.141h-3.139c-.187 0-.351-.082-.492-.248l-5.178-6.589-1.448 1.374v5.111c0 .235-.117.352-.351.352H5.505c-.236 0-.354-.117-.354-.352V.353c0-.233.118-.353.354-.353h2.431c.234 0 .351.12.351.353v14.343l6.203-6.272c.165-.165.33-.246.495-.246h3.239c.144 0 .236.06.285.18.046.149.034.255-.036.315l-6.555 6.344 6.836 8.507c.095.104.117.208.07.358"/></svg>`;
}

function paperIconSVG() {
  return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>`;
}

function externalLinkSVG() {
  return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 19H5V5h7V3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/></svg>`;
}

function formatDate(dateStr) {
  if (!dateStr) return null;
  const [year, month] = dateStr.split('-');
  return new Date(parseInt(year), parseInt(month) - 1)
    .toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

function buildDateRange(startDate, endDate) {
  const start = formatDate(startDate);
  const end   = formatDate(endDate);
  if (start && end) return `${start} – ${end}`;
  if (start) return `${start} – Present`;
  return null;
}

// ── Card builder ──────────────────────────────────────────────────────────────
function buildProjectCard(project) {
  const dateRange  = buildDateRange(project.startDate, project.endDate);
  const dateHTML   = dateRange ? `<span class="project-date">${dateRange}</span>` : '';
  const catSlug    = project.category.toLowerCase().replace(/\s+/g, '-');
  const categoryHTML = `<span class="project-category project-category--${catSlug}">${project.category}</span>`;

  const techTags = project.technologies
    .map(t => `<span class="project-tech-tag">${t}</span>`).join('');

  const githubBtn = project.githubUrl
    ? `<a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="project-link project-link--github" aria-label="View ${project.title} on GitHub">${githubIconSVG()}<span>GitHub</span></a>` : '';
  const kaggleBtn = project.kaggleUrl
    ? `<a href="${project.kaggleUrl}" target="_blank" rel="noopener noreferrer" class="project-link project-link--kaggle" aria-label="View ${project.title} on Kaggle">${kaggleIconSVG()}<span>Kaggle</span></a>` : '';
  const paperBtn  = project.paperUrl
    ? `<a href="${project.paperUrl}" target="_blank" rel="noopener noreferrer" class="project-link project-link--paper" aria-label="Read paper for ${project.title}">${paperIconSVG()}<span>Paper</span></a>` : '';
  const liveBtn   = project.liveUrl
    ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="project-link project-link--live" aria-label="Live demo of ${project.title}">${externalLinkSVG()}<span>Live Demo</span></a>` : '';

  const linksHTML = (githubBtn || kaggleBtn || paperBtn || liveBtn)
    ? `<div class="project-links">${githubBtn}${kaggleBtn}${paperBtn}${liveBtn}</div>` : '';

  const pubBadge = project.publication
    ? `<span class="project-publication-badge" title="Published Research"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="12" height="12"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>IEEE Published</span>` : '';

  return `
    <article class="project-card animate-project-card" aria-label="${project.title} project">
      <div class="project-card-image-wrapper">
        ${getIllustration(project.category)}
        <div class="project-card-overlay" aria-hidden="true"></div>
      </div>
      <div class="project-card-body">
        <div class="project-card-meta">${categoryHTML}${dateHTML}${pubBadge}</div>
        <h3 class="project-card-title">${project.title}</h3>
        <p class="project-card-description">${project.description}</p>
        <div class="project-tech-tags">${techTags}</div>
        ${linksHTML}
      </div>
    </article>`;
}

// ── Init ──────────────────────────────────────────────────────────────────────
function initProjects() {
  const container = document.getElementById('projects-container');
  if (!container) return;

  container.innerHTML = PROJECT_DATA.map(buildProjectCard).join('');
  observeProjectCards();
}

function observeProjectCards() {
  const cards = document.querySelectorAll('.animate-project-card');
  if (!cards.length) return;

  if (!('IntersectionObserver' in window)) {
    cards.forEach(c => c.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  cards.forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.08}s`;
    observer.observe(card);
  });
}

window.initProjects = initProjects;
function getIllustration(category) {
  return CARD_ILLUSTRATIONS[category] || CARD_ILLUSTRATIONS["Generative AI"];
}

// ── Icon helpers ──────────────────────────────────────────────────────────────
function githubIconSVG() {
  return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>`;
}

function kaggleIconSVG() {
  return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.825 23.859c-.022.092-.117.141-.281.141h-3.139c-.187 0-.351-.082-.492-.248l-5.178-6.589-1.448 1.374v5.111c0 .235-.117.352-.351.352H5.505c-.236 0-.354-.117-.354-.352V.353c0-.233.118-.353.354-.353h2.431c.234 0 .351.12.351.353v14.343l6.203-6.272c.165-.165.33-.246.495-.246h3.239c.144 0 .236.06.285.18.046.149.034.255-.036.315l-6.555 6.344 6.836 8.507c.095.104.117.208.07.358"/></svg>`;
}

function paperIconSVG() {
  return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>`;
}

function externalLinkSVG() {
  return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 19H5V5h7V3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/></svg>`;
}

function formatDate(dateStr) {
  if (!dateStr) return null;
  const [year, month] = dateStr.split('-');
  return new Date(parseInt(year), parseInt(month) - 1)
    .toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

function buildDateRange(startDate, endDate) {
  const start = formatDate(startDate);
  const end   = formatDate(endDate);
  if (start && end) return `${start} – ${end}`;
  if (start) return `${start} – Present`;
  return null;
}

// ── Card builder ──────────────────────────────────────────────────────────────
function buildProjectCard(project) {
  const dateRange  = buildDateRange(project.startDate, project.endDate);
  const dateHTML   = dateRange ? `<span class="project-date">${dateRange}</span>` : '';
  const catSlug    = project.category.toLowerCase().replace(/\s+/g, '-');
  const categoryHTML = `<span class="project-category project-category--${catSlug}">${project.category}</span>`;

  const techTags = project.technologies
    .map(t => `<span class="project-tech-tag">${t}</span>`).join('');

  const githubBtn = project.githubUrl
    ? `<a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="project-link project-link--github" aria-label="View ${project.title} on GitHub">${githubIconSVG()}<span>GitHub</span></a>` : '';
  const kaggleBtn = project.kaggleUrl
    ? `<a href="${project.kaggleUrl}" target="_blank" rel="noopener noreferrer" class="project-link project-link--kaggle" aria-label="View ${project.title} on Kaggle">${kaggleIconSVG()}<span>Kaggle</span></a>` : '';
  const paperBtn  = project.paperUrl
    ? `<a href="${project.paperUrl}" target="_blank" rel="noopener noreferrer" class="project-link project-link--paper" aria-label="Read paper for ${project.title}">${paperIconSVG()}<span>Paper</span></a>` : '';
  const liveBtn   = project.liveUrl
    ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="project-link project-link--live" aria-label="Live demo of ${project.title}">${externalLinkSVG()}<span>Live Demo</span></a>` : '';

  const linksHTML = (githubBtn || kaggleBtn || paperBtn || liveBtn)
    ? `<div class="project-links">${githubBtn}${kaggleBtn}${paperBtn}${liveBtn}</div>` : '';

  const pubBadge = project.publication
    ? `<span class="project-publication-badge" title="Published Research"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="12" height="12"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>IEEE Published</span>` : '';

  return `
    <article class="project-card animate-project-card" aria-label="${project.title} project">
      <div class="project-card-image-wrapper">
        ${getIllustration(project.category)}
        <div class="project-card-overlay" aria-hidden="true"></div>
      </div>
      <div class="project-card-body">
        <div class="project-card-meta">${categoryHTML}${dateHTML}${pubBadge}</div>
        <h3 class="project-card-title">${project.title}</h3>
        <p class="project-card-description">${project.description}</p>
        <div class="project-tech-tags">${techTags}</div>
        ${linksHTML}
      </div>
    </article>`;
}

// ── Init ──────────────────────────────────────────────────────────────────────
function initProjects() {
  const container = document.getElementById('projects-container');
  if (!container) return;

  container.innerHTML = PROJECT_DATA.map(buildProjectCard).join('');
  observeProjectCards();
}

function observeProjectCards() {
  const cards = document.querySelectorAll('.animate-project-card');
  if (!cards.length) return;

  if (!('IntersectionObserver' in window)) {
    cards.forEach(c => c.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  cards.forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.08}s`;
    observer.observe(card);
  });
}

window.initProjects = initProjects;
function getIllustration(category) {
  return CARD_ILLUSTRATIONS[category] || CARD_ILLUSTRATIONS["Generative AI"];
}

// ── Icon helpers ──────────────────────────────────────────────────────────────
function githubIconSVG() {
  return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>`;
}

function kaggleIconSVG() {
  return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.825 23.859c-.022.092-.117.141-.281.141h-3.139c-.187 0-.351-.082-.492-.248l-5.178-6.589-1.448 1.374v5.111c0 .235-.117.352-.351.352H5.505c-.236 0-.354-.117-.354-.352V.353c0-.233.118-.353.354-.353h2.431c.234 0 .351.12.351.353v14.343l6.203-6.272c.165-.165.33-.246.495-.246h3.239c.144 0 .236.06.285.18.046.149.034.255-.036.315l-6.555 6.344 6.836 8.507c.095.104.117.208.07.358"/></svg>`;
}

function paperIconSVG() {
  return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>`;
}

function externalLinkSVG() {
  return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 19H5V5h7V3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/></svg>`;
}

function formatDate(dateStr) {
  if (!dateStr) return null;
  const [year, month] = dateStr.split('-');
  return new Date(parseInt(year), parseInt(month) - 1)
    .toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

function buildDateRange(startDate, endDate) {
  const start = formatDate(startDate);
  const end   = formatDate(endDate);
  if (start && end) return `${start} – ${end}`;
  if (start) return `${start} – Present`;
  return null;
}

// ── Card builder ──────────────────────────────────────────────────────────────
function buildProjectCard(project) {
  const dateRange  = buildDateRange(project.startDate, project.endDate);
  const dateHTML   = dateRange ? `<span class="project-date">${dateRange}</span>` : '';
  const catSlug    = project.category.toLowerCase().replace(/\s+/g, '-');
  const categoryHTML = `<span class="project-category project-category--${catSlug}">${project.category}</span>`;

  const techTags = project.technologies
    .map(t => `<span class="project-tech-tag">${t}</span>`).join('');

  const githubBtn = project.githubUrl
    ? `<a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="project-link project-link--github" aria-label="View ${project.title} on GitHub">${githubIconSVG()}<span>GitHub</span></a>` : '';
  const kaggleBtn = project.kaggleUrl
    ? `<a href="${project.kaggleUrl}" target="_blank" rel="noopener noreferrer" class="project-link project-link--kaggle" aria-label="View ${project.title} on Kaggle">${kaggleIconSVG()}<span>Kaggle</span></a>` : '';
  const paperBtn  = project.paperUrl
    ? `<a href="${project.paperUrl}" target="_blank" rel="noopener noreferrer" class="project-link project-link--paper" aria-label="Read paper for ${project.title}">${paperIconSVG()}<span>Paper</span></a>` : '';
  const liveBtn   = project.liveUrl
    ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="project-link project-link--live" aria-label="Live demo of ${project.title}">${externalLinkSVG()}<span>Live Demo</span></a>` : '';

  const linksHTML = (githubBtn || kaggleBtn || paperBtn || liveBtn)
    ? `<div class="project-links">${githubBtn}${kaggleBtn}${paperBtn}${liveBtn}</div>` : '';

  const pubBadge = project.publication
    ? `<span class="project-publication-badge" title="Published Research"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="12" height="12"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>IEEE Published</span>` : '';

  return `
    <article class="project-card animate-project-card" aria-label="${project.title} project">
      <div class="project-card-image-wrapper">
        ${getIllustration(project.category)}
        <div class="project-card-overlay" aria-hidden="true"></div>
      </div>
      <div class="project-card-body">
        <div class="project-card-meta">${categoryHTML}${dateHTML}${pubBadge}</div>
        <h3 class="project-card-title">${project.title}</h3>
        <p class="project-card-description">${project.description}</p>
        <div class="project-tech-tags">${techTags}</div>
        ${linksHTML}
      </div>
    </article>`;
}

// ── Init ──────────────────────────────────────────────────────────────────────
function initProjects() {
  const container = document.getElementById('projects-container');
  if (!container) return;

  container.innerHTML = PROJECT_DATA.map(buildProjectCard).join('');
  observeProjectCards();
}

function observeProjectCards() {
  const cards = document.querySelectorAll('.animate-project-card');
  if (!cards.length) return;

  if (!('IntersectionObserver' in window)) {
    cards.forEach(c => c.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  cards.forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.08}s`;
    observer.observe(card);
  });
}

window.initProjects = initProjects;
function getIllustration(category) {
  return CARD_ILLUSTRATIONS[category] || CARD_ILLUSTRATIONS["Generative AI"];
}

// ── Icon helpers ──────────────────────────────────────────────────────────────
function githubIconSVG() {
  return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>`;
}

function kaggleIconSVG() {
  return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.825 23.859c-.022.092-.117.141-.281.141h-3.139c-.187 0-.351-.082-.492-.248l-5.178-6.589-1.448 1.374v5.111c0 .235-.117.352-.351.352H5.505c-.236 0-.354-.117-.354-.352V.353c0-.233.118-.353.354-.353h2.431c.234 0 .351.12.351.353v14.343l6.203-6.272c.165-.165.33-.246.495-.246h3.239c.144 0 .236.06.285.18.046.149.034.255-.036.315l-6.555 6.344 6.836 8.507c.095.104.117.208.07.358"/></svg>`;
}

function paperIconSVG() {
  return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>`;
}

function externalLinkSVG() {
  return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 19H5V5h7V3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/></svg>`;
}

function formatDate(dateStr) {
  if (!dateStr) return null;
  const [year, month] = dateStr.split('-');
  return new Date(parseInt(year), parseInt(month) - 1)
    .toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

function buildDateRange(startDate, endDate) {
  const start = formatDate(startDate);
  const end   = formatDate(endDate);
  if (start && end) return `${start} – ${end}`;
  if (start) return `${start} – Present`;
  return null;
}

// ── Card builder ──────────────────────────────────────────────────────────────
function buildProjectCard(project) {
  const dateRange  = buildDateRange(project.startDate, project.endDate);
  const dateHTML   = dateRange ? `<span class="project-date">${dateRange}</span>` : '';
  const catSlug    = project.category.toLowerCase().replace(/\s+/g, '-');
  const categoryHTML = `<span class="project-category project-category--${catSlug}">${project.category}</span>`;

  const techTags = project.technologies
    .map(t => `<span class="project-tech-tag">${t}</span>`).join('');

  const githubBtn = project.githubUrl
    ? `<a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="project-link project-link--github" aria-label="View ${project.title} on GitHub">${githubIconSVG()}<span>GitHub</span></a>` : '';
  const kaggleBtn = project.kaggleUrl
    ? `<a href="${project.kaggleUrl}" target="_blank" rel="noopener noreferrer" class="project-link project-link--kaggle" aria-label="View ${project.title} on Kaggle">${kaggleIconSVG()}<span>Kaggle</span></a>` : '';
  const paperBtn  = project.paperUrl
    ? `<a href="${project.paperUrl}" target="_blank" rel="noopener noreferrer" class="project-link project-link--paper" aria-label="Read paper for ${project.title}">${paperIconSVG()}<span>Paper</span></a>` : '';
  const liveBtn   = project.liveUrl
    ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="project-link project-link--live" aria-label="Live demo of ${project.title}">${externalLinkSVG()}<span>Live Demo</span></a>` : '';

  const linksHTML = (githubBtn || kaggleBtn || paperBtn || liveBtn)
    ? `<div class="project-links">${githubBtn}${kaggleBtn}${paperBtn}${liveBtn}</div>` : '';

  const pubBadge = project.publication
    ? `<span class="project-publication-badge" title="Published Research"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="12" height="12"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>IEEE Published</span>` : '';

  return `
    <article class="project-card animate-project-card" aria-label="${project.title} project">
      <div class="project-card-image-wrapper">
        ${getIllustration(project.category)}
        <div class="project-card-overlay" aria-hidden="true"></div>
      </div>
      <div class="project-card-body">
        <div class="project-card-meta">${categoryHTML}${dateHTML}${pubBadge}</div>
        <h3 class="project-card-title">${project.title}</h3>
        <p class="project-card-description">${project.description}</p>
        <div class="project-tech-tags">${techTags}</div>
        ${linksHTML}
      </div>
    </article>`;
}

// ── Init ──────────────────────────────────────────────────────────────────────
function initProjects() {
  const container = document.getElementById('projects-container');
  if (!container) return;

  container.innerHTML = PROJECT_DATA.map(buildProjectCard).join('');
  observeProjectCards();
}

function observeProjectCards() {
  const cards = document.querySelectorAll('.animate-project-card');
  if (!cards.length) return;

  if (!('IntersectionObserver' in window)) {
    cards.forEach(c => c.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  cards.forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.08}s`;
    observer.observe(card);
  });
}

window.initProjects = initProjects;

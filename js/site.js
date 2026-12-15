// Year dynamique
document.getElementById('year').textContent = new Date().getFullYear();

// Theme toggle
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') document.documentElement.classList.add('light-theme');
themeToggle.addEventListener('click', () => {
  document.documentElement.classList.toggle('light-theme');
  localStorage.setItem('theme', document.documentElement.classList.contains('light-theme') ? 'light' : 'dark');
});

// Cursor glow
const glow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
});

// Hamburger
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
hamburger.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); mobileMenu.classList.toggle('open'); }
});
function closeMobile() {
  mobileMenu.classList.remove('open');
}

// Scroll reveal
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, (Array.from(reveals).indexOf(entry.target) % 4) * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
reveals.forEach(el => revealObserver.observe(el));

// Skill bars animation
const skillBars = document.querySelectorAll('.skill-bar-fill');
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target;
      fill.style.width = fill.dataset.width;
      barObserver.unobserve(fill);
    }
  });
}, { threshold: 0.5 });
skillBars.forEach(bar => barObserver.observe(bar));

// Counter animation
function animateCount(el, target) {
  let start = 0;
  const duration = 1800;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target) + '+';
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
const countEls = document.querySelectorAll('[data-count]');
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCount(entry.target, parseInt(entry.target.dataset.count));
      countObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
countEls.forEach(el => countObserver.observe(el));

// Nav scroll effect
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  nav.style.background = window.scrollY > 60 ? 'rgba(5,5,5,0.92)' : 'rgba(5,5,5,0.7)';
  if (document.documentElement.classList.contains('light-theme')) {
    nav.style.background = window.scrollY > 60 ? 'rgba(248,249,252,0.95)' : 'rgba(248,249,252,0.85)';
  }
});

// GA4 events (délégation)
function track(name, params){ if (typeof gtag === 'function') gtag('event', name, params || {}); }
document.addEventListener('click', (e) => {
  const a = e.target.closest('a');
  if (!a) return;
  const href = a.getAttribute('href') || '';
  if (href.includes('wa.me')) track('click_whatsapp', { location: a.closest('section')?.id || 'nav' });
  else if (href.includes('netlify.app')) track('click_project_link', { project: href });
  else if (a.classList.contains('social-btn')) track('click_social', { network: href.includes('facebook') ? 'facebook' : 'email' });
});

// EmailJS : chargé paresseusement au premier focus du formulaire (perf — hors chemin critique)
let emailjsReady = null;
function loadEmailJS() {
  if (emailjsReady) return emailjsReady;
  emailjsReady = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
    s.onload = () => { emailjs.init({ publicKey: 'mYWa9hvDiefcVm3aS' }); resolve(); };
    s.onerror = () => reject(new Error('emailjs load failed'));
    document.head.appendChild(s);
  });
  return emailjsReady;
}
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
contactForm.addEventListener('focusin', () => { loadEmailJS().catch(() => {}); }, { once: true });
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const honeypot = contactForm.querySelector('#form-website');
  if (honeypot && honeypot.value.trim() !== '') {
    formStatus.style.display = 'block';
    formStatus.style.color = '#ef4444';
    formStatus.textContent = '✗ Erreur. Écrivez-nous sur WhatsApp.';
    return;
  }
  track('form_submit_start', { project_type: document.getElementById('form-type').value });
  formStatus.style.display = 'block';
  formStatus.style.color = 'var(--gray-light)';
  formStatus.textContent = 'Envoi en cours...';
  loadEmailJS()
    .then(() => emailjs.sendForm('service_18wvdsk', 'template_sog', contactForm))
    .then(() => {
      track('form_submit_success');
      formStatus.style.color = '#22c55e';
      formStatus.textContent = '✓ Message envoyé ! Nous vous répondrons sous 2h.';
      contactForm.reset();
    })
    .catch(() => {
      track('form_submit_error');
      formStatus.style.color = '#ef4444';
      formStatus.textContent = '✗ Erreur. Écrivez-nous sur WhatsApp.';
    });
});

// FAQ accordion
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
    btn.setAttribute('aria-expanded', !isOpen);
  });
});

// SOG Bot (assistant par règles — décision : pas de LLM, voir AI_DECISION.md)
const chatFab = document.getElementById('chatFab');
const chatPanel = document.getElementById('chatPanel');
const chatBody = document.getElementById('chatBody');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
chatFab.addEventListener('click', () => {
  chatPanel.classList.toggle('open');
  if (chatPanel.classList.contains('open')) chatInput.focus();
  track('chat_open');
});
document.getElementById('chatClose').addEventListener('click', () => chatPanel.classList.remove('open'));

const botRules = [
  { k: ['tarif','prix','coûte','cout','combien','budget','fcfa'], a: 'Trois formules : <strong>Vitrine Pro</strong> 250k–350k FCFA (3-7 j), <strong>E-commerce</strong> 600k–900k FCFA (2-4 sem.), <strong>Sur-mesure & Apps</strong> dès 1M FCFA. Devis gratuit en 24h. Voir la section <a href="#pricing">Tarifs</a>.' },
  { k: ['délai','delai','temps','rapide','quand','livraison','vite'], a: 'Livraison en <strong>3 à 7 jours</strong> pour un site vitrine, <strong>2 à 4 semaines</strong> pour un e-commerce. On respecte toujours les délais convenus ⚡' },
  { k: ['service','propose','faites','offre','pouvez'], a: 'Sites web, e-commerce, branding, UI/UX, apps mobiles (Flutter / React Native / Kotlin), plateformes SaaS, automatisations IA et accompagnement digital.' },
  { k: ['devis','contact','whatsapp','appeler','joindre','parler','discut'], a: 'Le plus simple : <a href="https://wa.me/2290148411414" target="_blank">WhatsApp +229 01 48 41 14 14</a> — réponse sous 2h. Ou remplissez le <a href="#contact">formulaire de contact</a>.' },
  { k: ['ia','chatbot','automatis','bot','intelligence'], a: 'Nous déployons des chatbots WhatsApp, qualification de leads automatique et process métier automatisés. C\'est d\'ailleurs grâce à une telle automatisation que je vous réponds ici 🤖' },
  { k: ['app','mobile','flutter','android','ios','kotlin','react native'], a: 'Oui ! Apps multi-plateformes avec <strong>Flutter</strong> ou <strong>React Native</strong>, et Android natif en <strong>Kotlin / Jetpack Compose</strong>. Une app, deux stores.' },
  { k: ['e-commerce','boutique','vente','magasin','panier','momo','mobile money'], a: 'Boutiques en ligne avec panier, paiement <strong>MTN / Moov Mobile Money</strong>, gestion stocks et tableau de bord vendeur. Pack E-commerce : 600k–900k FCFA.' },
  { k: ['paiement','payer','acompte','moov','mtn','virement'], a: 'Mobile Money (MTN, Moov), carte bancaire, virement bancaire (local ou international), paiement en plusieurs fois. <strong>Acompte 50 %</strong> au démarrage, solde à la livraison.' },
  { k: ['bonjour','salut','hello','coucou','bonsoir'], a: 'Bonjour ! 😊 Comment puis-je vous aider aujourd\'hui ?' },
  { k: ['merci','super','parfait','génial'], a: 'Avec plaisir ! N\'hésitez pas si vous avez d\'autres questions 🙌' },
  { k: ['portfolio','réalis','projet','exemple','client'], a: 'Découvrez nos réalisations live dans la section <a href="#projects">Projets</a> : Aïcha Store, SOG Market, Pulse X9…' },
  { k: ['où','ou','adresse','cotonou','bénin','benin','loge','international','monde'], a: 'Basés à <strong>Cotonou (Bénin)</strong>, nous accompagnons des clients <strong>partout dans le monde</strong> — Afrique, Europe, Amérique. Tout se fait à distance : WhatsApp, email, visio, créneaux adaptés à votre fuseau horaire.' },
  { k: ['ia','ai'], a: 'Nos expertises IA : chatbots intelligents, réponses automatiques WhatsApp, qualification des leads, automatisations n8n/Make. Devis sur mesure dès 1M FCFA.' },
  { k: ['flutter'], a: 'Flutter / Dart : apps iOS & Android performantes, design sur mesure, déploiement rapide sur les deux stores.' },
  { k: ['react'], a: 'React Native / Expo : code unique, expérience native, intégrations avancées (paiement, notifications, API).' },
  { k: ['kotlin'], a: 'Kotlin & Jetpack Compose : apps Android natives, performance maximale, architecture clean, Material 3.' },
  { k: ['saas','plateforme','dashboard'], a: 'Plateformes SaaS avec Next.js, Supabase, Stripe : dashboards temps réel, multi-utilisateurs, paiements intégrés.' },
  { k: ['seo','référenc','google'], a: 'SEO intégré dès la conception : structure, balises, vitesse, données structurées — marché local &amp; international.' },
  { k: ['branding','logo','identité','charte'], a: 'Branding complet : logo, charte graphique, identité visuelle forte et mémorable qui inspire confiance.' },
  { k: ['bug','problème','erreur','ne marche'], a: 'Décrivez le souci ici ou écrivez direct sur <a href="https://wa.me/2290148411414" target="_blank">WhatsApp</a> — on regarde ça ensemble.' },
];

function botAnswer(text) {
  const t = (text || '').toLowerCase();
  for (const r of botRules) {
    if (r.k.some(k => t.includes(k))) return r.a;
  }
  return 'Merci pour votre message ! Pour une réponse précise sur votre projet, écrivez-nous sur <a href="https://wa.me/2290148411414" target="_blank">WhatsApp</a> ou passez par le <a href="#contact">formulaire</a>. Alexandre répond sous 2h ⏱️';
}

function addMsg(text, who) {
  const d = document.createElement('div');
  d.className = 'chat-msg ' + who;
  d.innerHTML = text;
  chatBody.appendChild(d);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function botReply(userText) {
  const typing = document.createElement('div');
  typing.className = 'chat-typing';
  typing.innerHTML = '<span></span><span></span><span></span>';
  chatBody.appendChild(typing);
  chatBody.scrollTop = chatBody.scrollHeight;
  setTimeout(() => {
    typing.remove();
    addMsg(botAnswer(userText), 'bot');
    track('chat_message', { q: userText.slice(0, 80) });
  }, 600 + Math.random() * 500);
}

chatForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const v = chatInput.value.trim();
  if (!v) return;
  addMsg(v.replace(/</g,'&lt;'), 'user');
  chatInput.value = '';
  botReply(v);
});
document.getElementById('chatQuick').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-q]');
  if (!b) return;
  const q = b.dataset.q;
  addMsg(q, 'user');
  botReply(q);
});
# Documentation technique — SOG Digital Studio

**Date** : 13 décembre 2026 · Phase E5

---

## 1. Stack

| Couche | Choix | Pourquoi |
|--------|-------|----------|
| Front | HTML + CSS + JS vanilla | Zéro build, hébergement statique gratuit |
| Animations | Intersection Observer + CSS | Pas de GSAP (poids / licence) |
| Formulaire | EmailJS (client) | Pas de backend |
| Analytics | GA4 (`G-NDEDPK1FCH`) | Gratuit |
| Hébergement | Netlify | Auto-deploy Git, HTTPS, CDN |
| Lint | HTMLHint | CI GitHub Actions |
| E2E | Playwright | Chromium + mobile emulation |

---

## 2. Structure des fichiers

```
SOG DIGITAL STUDIO/
├── sog-digital-studio.html      ← page unique (corps HTML)
├── css/site.css                 ← styles extraits (Phase E3)
├── js/site.js                   ← comportements (theme, FAQ, chat, form)
├── checklist.html               ← lead magnet
├── blog/                        ← 6 articles + index
├── tests/e2e.spec.js            ← tests Playwright
├── playwright.config.js
├── package.json                 ← scripts lint / test / serve
├── .github/workflows/ci.yml     ← lint au push/PR
├── netlify.toml                 ← publish + redirects + headers
├── .htmlhintrc
├── docs (voir ci-dessous)
└── assets (PNG)
```

---

## 3. Commandes

```bash
npm install          # dépendances dev
npm run lint         # HTMLHint sur *.html + blog/
npm test             # Playwright (démarre un serveur local auto)
npm run serve        # serveur local :8080
```

CI GitHub : push sur `main` ou PR → job `lint` (voir `.github/workflows/ci.yml`).
Le job E2E est commented dans le workflow — le décommenter après `npx playwright install --with-deps chromium`.

---

## 4. Points d'attention

| Sujet | Règle |
|-------|-------|
| **EmailJS** | Public key / Service / Template dans `js/site.js` + head de la page — jamais de clé secrète serveur (client-side only) |
| **Honeypot** | Champ `#form-website` obligatoire — ne pas retirer |
| **GA4** | 2 snippets head + events dans `js/site.js` |
| **Chatbot** | Mots-clés dans `js/site.js` → objet `rules` — étendre sans toucher au HTML |
| **URL Dashboard Seller** | Lien `dasgboard-seller.netlify.app` = domaine réel en ligne (typo historique) — ne pas corriger sans redéployer le projet cible |
| **Thème** | Classe `.light-theme` sur `<html>` + `localStorage.theme` |

---

## 5. Déploiement

Voir `DEPLOY.md` (GitHub + Netlify import, GA4, Looker, KPI).
`netlify.toml` : publish `.`, redirect `/` → `/sog-digital-studio.html`, headers sécurité de base.

---

## 6. Tests

- `tests/e2e.spec.js` : nav, FAQ, chatbot, honeypot, thème, menu mobile.
- Lancer : `node "node_modules\@playwright\test\cli.js" test` (Chrome système via `channel: 'chrome'` — pas d'installation Playwright requise ; `tests/server.js` démarre automatiquement).
- HTML : `node "node_modules\htmlhint\dist\cli\htmlhint.js" <fichiers>` · Perf/a11y : `npx lighthouse <url> --only-categories=accessibility,performance,seo,best-practices`.

---

## 7. Architecture & flux (schéma 1 page)

```
 ACQUISITION                         SITE & OUTILS                        CONVERSION / DONNÉES
 ───────────                         ─────────────                        ─────────────────────

 Google (SEO, blog 6 guides)  ─┐
 Réseaux sociaux               ─┼──▶  VISITEUR
 Bouche-à-oreille / direct     ─┘        │
                                         ▼
                            ┌────────────────────────────────┐
                            │  sog-digital-studio.html       │
                            │  hébergé : Netlify (redirect /)│◀── GitHub (repo)
                            │  CI : GitHub Actions           │◀──   └─ push → lint HTML
                            │   ├─ htmlhint                  │       + E2E Playwright
                            │   └─ e2e 20 tests (Chrome)     │       + Lighthouse (P0.7)
                            └────────────────────────────────┘
                              │        │          │          │
              ┌───────────────┘        │          │          └────────────────┐
              ▼                        ▼          ▼                           ▼
       💬 WhatsApp              📝 Formulaire   🤖 SOG Bot             📊 GA4 (G-NDEDPK1FCH)
       (229 01 48 41 14 14)    (honeypot ✓)    (règles js/site.js)     events : cta_click,
              │                        │          │                      form_*, chat_open…
              │                        ▼          │                             │
              │               EmailJS (lazy,      │                             ▼
              │                au 1er focus)       │                    Looker Studio
              │                        │          │                    (BILAN_30J.md)
              ▼                        ▼          ▼
       ╔══════════════════════════════════════════════╗
       ║  LEAD QUALIFIÉ — boîte mail gmail + WhatsApp ║
       ╚══════════════════════════════════════════════╝
              │
              ▼
       Relance J0/J2/J5 (RELANCE.md, WhatsApp Business)
              │
              ▼
       Devis 24 h (PLAN_COMMERCIAL.md) → Contrat (CONTRAT.md)
              │
              ▼
       Paiement acompte 50 % (Mobile Money / carte / virement) → Production → Livraison
              │
              ▼
       Témoignage J+7 → maintenance récurrente (MAINTENANCE.md)

 SURVEILLANCE : UptimeRobot (ping / toutes les 5 min) → alerte e-mail si site down
```

**Sources de vérité** : `netlify.toml` + `DEPLOY.md` (prod) · `js/site.js` (events GA4, EmailJS, chatbot) · `tests/` (qualité) · `BILAN_30J.md` / `LOOKER_SETUP.md` (mesure).

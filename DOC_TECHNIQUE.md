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
- Lancer : `npx playwright install chromium` une fois, puis `npm test`.

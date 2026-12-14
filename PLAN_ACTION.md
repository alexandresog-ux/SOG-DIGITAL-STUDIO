# Plan d'action de correction — SOG Digital Studio

**Statut** : Validé
**Date** : 13 décembre 2026
**Contexte** : Audit « Équipe IA d'excellence » du projet (landing page one-page `sog-digital-studio.html` + 4 captures projets). Plan de correction de A à Z, priorisé, par rôle.

**Hypothèses** : projet solo, hébergement type Netlify, objectif = leads WhatsApp, outils gratuits/freemium. Chaque tâche est classée **P0** (bloquant) → **P3** (optimisation).

---

## Phase A — Corrections bloquantes (Jour 1 · P0)

| # | Tâche | Rôle | Effort |
|---|-------|------|--------|
| A1 | Vérifier l'URL réelle du Dashboard Seller et corriger la typo `dasgboard-seller.netlify.app` (l.1740) | Développeur | 5 min |
| A2 | Renommer le dossier `SOG DITAL STUDIO` → `SOG DIGITAL STUDIO` | Développeur | 2 min |
| A3 | Remplacer les OG/Twitter `via.placeholder.com` par une vraie bannière 1200×630 hébergée (capture hero ou logo) | UX/UI + Copy | 30 min |
| A4 | JSON-LD : mettre l'URL réelle du site, retirer `aggregateRating` non sourcé (risque de pénalité Google) | Copy/SEO | 10 min |
| A5 | Créer un favicon/logo réel (SVG du monogramme SOG) à la place du « S » générique | UX/UI | 30 min |
| A6 | Ajouter un honeypot + limites basiques sur le formulaire EmailJS (anti-spam) | Architecte + Dev | 45 min |

---

## Phase B — Mesure & fiabilité (Semaine 1 · P1)

| # | Tâche | Rôle | Effort |
|---|-------|------|--------|
| B1 | Installer GA4 + events : clic WhatsApp, submit formulaire, clic « Voir le site » | Data Analyst + PM | 1 h |
| B2 | Dashboard de suivi simple (Looker Studio : sessions, leads, sources) | Data Analyst | 1 h |
| B3 | Auditer les chiffres affichés (30+, 98%, 5★, +150%/+250%) : sourcer ou temporairement retirer les non vérifiés | Data Analyst + Commercial | 1 h |
| B4 | Benchmark concurrentiel rapide (5 agences digitales Cotonou/Lomé) : offres, prix, présence | Intelligence économique | 2 h |
| B5 | Documenter le déploiement (fichier DEPLOY.md : Netlify, domaine, EmailJS, variable d'env) | Architecte | 45 min |

---

## Phase C — Offre & conversion (Semaine 2 · P1)

| # | Tâche | Rôle | Effort |
|---|-------|------|--------|
| C1 | Publier 3 paliers tarifaires (Vitrine / E-commerce / Sur-mesure) avec fourchettes de prix | Commercial B2B | 2 h |
| C2 | Packager l'offre : 3 bundles nommés + argumentaire de closing | Commercial + Copy | 2 h |
| C3 | Lead magnet : « Checklist : 10 erreurs qui tuent votre site » (PDF ou page) + champ email | Growth + Copy | 3 h |
| C4 | Démo chatbot IA sur le site (mini-assistant « Poser une question à SOG Bot ») = preuve de l'offre Automatisations IA | AI Engineer | 4-6 h |
| C5 | Relance automatique J+2 sur les soumissions de formulaire (EmailJS ou séquence WhatsApp manuelle) | Growth | 2 h |
| C6 | Créer un contrat type + proposition commerciale PDF | Commercial | 2 h |

---

## Phase D — Contenu & preuve (Semaines 3-4 · P2)

| # | Tâche | Rôle | Effort |
|---|-------|------|--------|
| D1 | 4-6 articles SEO locaux (ex. « Site web entreprise Cotonou », « Boutique en ligne Bénin ») | Copywriter | 6 h |
| D2 | 2 case studies détaillées (Aïcha Store, SOG Market) : contexte, livrable, résultats chiffrés | Expert métier + Copy | 4 h |
| D3 | Études de cas format témoignage enrichi (avant/après, captures annotées) | Expert métier | 3 h |
| D4 | Newsletter simple (lead magnet → séquence de 3 emails de nurture) | Growth | 3 h |
| D5 | Maquettes Figma du site (design system documenté : couleurs, typo, composants) | UX/UI | 3 h |
| D6 | Tests utilisateurs légers (5 personnes : tester le parcours jusqu'au WhatsApp) | UX/UI + PM | 2 h |

---

## Phase E — Industrialisation (Mois 2 · P2/P3)

| # | Tâche | Rôle | Effort |
|---|-------|------|--------|
| E1 | Passer le projet sous Git + GitHub (historique, collaboration future) | Développeur | 1 h |
| E2 | CI/CD : lint HTML/CSS/JS + déploiement auto au push | DevOps/Architecte | 2 h |
| E3 | Découper le fichier unique en modules (ou au minimum : extraire CSS/JS) | Développeur | 3 h |
| E4 | Tests E2E légers (Playwright : formulaire, navigation, FAQ) | Développeur | 3 h |
| E5 | Documentation technique + documentation utilisateur (guide de mise à jour du site) | Architecte | 2 h |
| E6 | Page mentions légales + politique de RGPD (formulaire, cookies GA4) | Expert métier (juridique) | 2 h |

---

## Phase F — Stratégie & croissance (Mois 2-3 · P2/P3)

| # | Tâche | Rôle | Effort |
|---|-------|------|--------|
| F1 | 1-page stratégique : vision, segments, objectifs 2026, KPIs | Visionnaire & Stratège | 2 h |
| F2 | Roadmap produit 6 mois (site → chatbot → offres → contenu) | Product Manager | 2 h |
| F3 | Plan marketing : canaux, budget ads, calendrier éditorial | Growth Marketer | 3 h |
| F4 | Plan commercial : pipeline, scripts de vente WhatsApp, suivi leads | Commercial B2B | 3 h |
| F5 | Pitch deck 8 slides (pour prospection LinkedIn/institutions) | Stratège + Commercial | 3 h |
| F6 | Plan de maintenance + plan de mise à l'échelle (passage solo → sous-traitance) | Architecte + Stratège | 2 h |
| F7 | A/B test : 2 variantes du hero (accroche) mesurées sur 2 semaines | PM + Data Analyst | 2 h |

---

## Séquence recommandée (vue timeline)

```
S1   [A1→A6] + [B1→B3]   → site sain + mesurable
S2   [C1→C6]             → offre vendable
S3-4 [D1→D6]             → preuve + SEO
S5-8 [E1→E6]             → base solide
S9-12 [F1→F7]            → croissance
```

**Règle** : rien de la Phase C ne démarre avant B1 (sinon vous optimisez à l'aveugle) ; rien de la Phase F ne démarre avant D2 (sinon la croissance n'a pas de preuve à amplifier).

---

## Résumé des priorités

| Priorité | Phases | Objectif |
|----------|--------|----------|
| P0 | A | Corriger les erreurs bloquantes (typos, SEO risqué, anti-spam) |
| P1 | B, C | Rendre le site mesurable et l'offre vendable |
| P2 | D, E | Construire la preuve et la base technique solide |
| P3 | F | Structurer la croissance à long terme |

# Plan d'action de correction — SOG Digital Studio

**Date** : 13 décembre 2026 · Suite à l'audit Mode 3 (Équipe IA d'excellence)  
**Principe** : P0 = bloque la mise en ligne / les premiers leads · P1 = crédibilité & pilotage (30 j) · P2 = différenciation (mois 2) · P3 = maturité (mois 3)

---

## P0 — Bloquant (avant de pousser les premiers leads)

| # | Tâche | Rôle(s) | Livrable | Effort | Échéance |
|---|-------|---------|----------|--------|----------|
| P0.1 | Exécuter les tests E2E (Chromium + `npm test`) | Développeur Full Stack | Rapport de tests vert | 1 h | S1 · lundi |
| P0.2 | Brancher la surveillance uptime (UptimeRobot) + vérifier le build Netlify en prod | Architecte Solution | Alerte active + URL live confirmée | 0,5 h | S1 · lundi |
| P0.3 | Relecture juridique du `CONTRAT.md` (ou disclaimer « à valider par un juriste ») + cohérence mentions légales | Expert Métier + Commercial B2B | Contrat jugé utilisable / disclaimer ajouté | 2 h | S1 · mardi |
| P0.4 | Créer le dashboard Looker Studio + snapshot initial GA4 | Chercheur & Data Analyst | Lien dashboard en signet + premiers chiffres | 2 h | S1 · mercredi |
| P0.5 | Activer la séquence WhatsApp J+0/J+2/J+5 + catalogue WhatsApp Business | Growth Marketer | 3 templates prêts + catalogue à jour | 1 h | S1 · mercredi |
| P0.6 | Exécuter le protocole tests utilisateurs (3 profils mini sur 5) | UX/UI Designer | Grille remplie + 5 correctifs priorisés | 3 h | S1–S2 |
| P0.7 | Audit a11y + perf (Lighthouse mobile) et fix des scores < 90 | UX/UI Designer + Développeur | Score ≥ 90 / ≥ 95 a11y | 1,5 h | S1 · jeudi |

---

## P1 — Crédibilité & pilotage (30 premiers jours)

| # | Tâche | Rôle(s) | Livrable | Effort | Échéance |
|---|-------|---------|----------|--------|----------|
| P1.1 | Business Model Canvas en 1 page (offres, flux, coûts, clients) | Visionnaire & Stratège | `BUSINESS_MODEL.md` | 1 h | S2 |
| P1.2 | **Plan de mise à l'échelle** : quand recruter, quel canal scaler, quel palier pousser | Visionnaire & Stratège | Section ajoutée à `MAINTENANCE.md` ou `STRATEGIE.md` | 2 h | S3 |
| P1.3 | Premier bilan 30 j : KPI réels vs cibles, décisions | Chercheur & Data Analyst | `BILAN_30J.md` | 1 h | S4 |
| P1.4 | Diagramme d'architecture 1 page (flux leads, outils, données) | Architecte Solution | Schéma dans `DOC_TECHNIQUE.md` | 1 h | S2 |
| P1.5 | 5–8 user stories + customer journey du lead (WA & formulaire) | Product Manager | `USER_STORIES.md` | 2 h | S2 |
| P1.6 | CRM opérationnel (Sheets/Notion : colonnes de `PLAN_COMMERCIAL.md` §8) | Commercial B2B | Pipeline à jour, 10 lignes min. | 1 h | S1–S2 |
| P1.7 | 2 témoignages clients chiffrés (avant/après) intégrés au site | Auteur • Copywriter | Blocs témoignages live | 2 h | S3 |
| P1.8 | Mettre à jour `PITCH_DECK.md` slide 6 avec chiffres réels | Visionnaire & Stratège | Deck exploitable | 0,5 h | S4 |

---

## P2 — Différenciation (mois 2)

| # | Tâche | Rôle(s) | Livrable | Effort | Échéance |
|---|-------|---------|----------|--------|----------|
| P2.1 | Décision IA : brancher un LLM sur SOG Bot **ou** recentrer le copy (« assistant » sans prétention LLM) | AI Engineer + Copywriter | Choix documenté + implémentation | 4 h | S5–S6 |
| P2.2 | Bibliothèque de prompts structurée (si LLM) + doc d'évaluation (hallucinations, refus) | AI Engineer | `PROMPTS.md` + tests | 3 h | S6 |
| P2.3 | Landing offre packagée « Pack Croissance » (page ou section) | Copywriter + UX/UI | Page live + CTA | 3 h | S6 |
| P2.4 | Test ads 50k FCFA **uniquement si** conversion hero/form ≥ 2 % | Growth Marketer | Rapport campagne | 2 h + budget | S7 |
| P2.5 | 1 partenariat signé (referral croisé) + kit partenaire 1 p. | Commercial B2B + Copywriter | Partenaire actif | 3 h | S6–S8 |
| P2.6 | Actualiser `BENCHMARK.md` (veille concurrentielle) | Chercheur & Data Analyst | Version datée | 2 h | S8 |

---

## P3 — Maturité (mois 3)

| # | Tâche | Rôle(s) | Livrable | Effort | Échéance |
|---|-------|---------|----------|--------|----------|
| P3.1 | Formation utilisateur (vidéo ou guide pas-à-pas : mettre à jour le site) | Product Manager + Développeur | `FORMATION.md` ou vidéo 10 min | 3 h | S9–S10 |
| P3.2 | Support outillé : FAQ auto + SLA visible + template réponses | Commercial B2B + Copywriter | Base réponses prête | 2 h | S9 |
| P3.3 | Version anglaise du site (`/en`) si trafic Ghana/Nigeria détecté | Développeur + Copywriter | Page EN live | 4 h | S11 (optionnel) |
| P3.4 | Revue OKR trimestrielle + roadmap T2 | Visionnaire & Stratège + PM | `ROADMAP_T2.md` | 2 h | S12 |
| P3.5 | Revue cybersécurité : dépendances, clés, headers, sauvegarde zip | Architecte Solution + Expert Métier | Checklist signée | 1 h | S12 |

---

## Dépendances & ordre critique

```
P0.1 tests verts ─┐
P0.2 uptime ──────┼─→ Premiers leads / mise en ligne assumée
P0.3 juridique ───┤
P0.4 dashboard ───┘
        ↓
P0.5 séquence WA + P0.6 tests users + P0.7 a11y  → conversion fiable
        ↓
P1.1–P1.8 (pilotage + preuve sociale)             → bilan 30 j
        ↓
P2.1–P2.6 (IA, offre packagée, ads, partenaires)  → différenciation
        ↓
P3.1–P3.5 (formation, support, scale, sécurité)   → maturité
```

---

## Charge totale estimée

| Phase | Effort | Quand |
|-------|--------|-------|
| **P0** | ~9 h | Semaine 1 |
| **P1** | ~10 h5 | Semaines 2–4 |
| **P2** | ~16 h (+ budget ads) | Mois 2 |
| **P3** | ~12 h | Mois 3 |
| **Total** | **~48 h** sur 12 semaines | ≈ 4 h/semaine |

---

## Règles

1. **Rien de P1 ne démarre tant que P0.1–P0.4 ne sont pas faits** (tests, uptime, juridique, dashboard).
2. Chaque tâche se termine par un **commit Git** ou un **lien** (dashboard, page live).
3. Revue chaque **vendredi** : cocher, reporter, ou tuer la tâche (pas de zombie).
4. Les rôles sont des casquettes : une seule personne les endosse toutes — prioriser par **impact lead**, pas par préférence.

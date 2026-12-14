# Plan de maintenance & évolution — SOG Digital Studio

**Date** : 13 décembre 2026 · Phase F6

---

## 1. Maintenance courante (run)

### Quotidien / Hebdo
| Action | Quand | Détail |
|--------|-------|--------|
| Messages WhatsApp | Ouvré, < 2h | Lead, devis, support client |
| KPI GA4 + Looker | Lundi 9h | Sessions, leads, conversion |
| Modération réseaux | 15 min/j | Commentaires, DMs |

### Mensuel
| Action | Détail |
|--------|--------|
| Lighthouse / vitesse | Cible ≥ 90 perf, ≥ 95 a11y |
| Liens sortants | Vérifier démos clients live |
| Captures projets | Mettre à jour si refonte client |
| Tarifs vs BENCHMARK.md | Ajuster si marché bouge |
| Sauvegarde locale | Zip du dossier projet (Git = source) |
| GA4 / EmailJS | Clés toujours valides |

### Trimestriel
- Revue ICP & positionnement (STRATEGIE.md)
- Revue offre / packs (PLAN_COMMERCIAL.md)
- Roadmap suivante 90 jours
- Audit contenu : articles à rafraîchir (maj date + données)

---

## 2. Process de changement site

1. **Branche Git** : `feat/xxx` ou `fix/xxx`
2. Modifier → `npm run lint` vert
3. Commit message claire : `feat|fix|docs|chore: ...`
4. Push → Netlify déploie (ou PR → CI lint)
5. Vérifier en prod : formulaire, WhatsApp, chatbot, mobile

**Ne pas** pousser sur `main` sans lint.

---

## 3. Évolutions candidates (backlog priorisé)

| Priorité | Évolution | Effort | Impact |
|----------|-----------|--------|--------|
| P0 | 404.html personnalisée | 1 h | UX |
| P0 | Favicon PNG multi-tailles + apple-touch | 0.5 h | Branding |
| P1 | Page portfolio complète (tous projets) | 3 h | SEO + preuve |
| P1 | Schema FAQPage sur la FAQ | 0.5 h | SEO |
| P1 | Version anglaise du site (`/en`) | 4 h | Marché Ghana/NG |
| P1 | Calculateur de prix interactif | 3 h | Conversion |
| P2 | Newsletter capture + Brevo/MailerLite | 3 h | Leads |
| P2 | Chatbot : export conversations | 2 h | Qualif leads |
| P2 | Dark/light auto selon `prefers-color-scheme` | 1 h | UX |
| P2 | Pages secteurs (santé, retail, éducation) | 2 h/page | SEO long tail |
| P3 | i18n multi (FR/EN/WI) | 8 h+ | Scale |
| P3 | Admin léger (Netlify CMS) pour blog | 4 h | Contenu sans dev |

---

## 4. Monitoring & alertes

| Outil | Ce qu'on suit | Seuil d'action |
|-------|---------------|----------------|
| GA4 | Sessions, événements | Chute > 30 % semaine |
| Search Console | Clics, erreurs d'index | Erreurs crawl ↑ |
| Netlify | Build status, domaine | Build rouge |
| UptimeRobot (free) | HTTPS / 5xx | Down > 5 min |
| EmailJS | Échecs `form_submit_error` | > 2/sem |

---

## 5. Backup & sécurité

- **Git** = backup principal (GitHub remote recommandé)
- **Export mensuel** zip du dossier (hors node_modules)
- **Secrets** : clés EmailJS/GA4 = publiques côté client — pas de clé privée dans le repo
- **Honeypot** formulaire : ne jamais retirer
- **Headers** : déjà dans `netlify.toml` (X-Frame, nosniff, referrer)

---

## 6. Support client (après livraison)

| Offre | Inclus |
|-------|--------|
| **Garantie 14 jours** | Bugs livraison corrigés gratuit |
| **Maintenance 30–50k/mois** | Sauvegardes, majs mineures, 1h conseil |
| **Évolutions** | Devis à part (nouvelles pages, features) |

**SLA** : réponse < 24h ouvré · fix P0 (site down) < 4h.

---

## 7. Check maintenance mensuelle (copier)

```
[ ] Lighthouse mobile ≥ 90
[ ] Formulaire testé (envoi + honeypot)
[ ] Liens WhatsApp / email OK
[ ] Captures projets à jour
[ ] Tarifs cohérents
[ ] GA4 + Looker : leads ce mois
[ ] Blog : 0–2 articles prévus prochaine période
[ ] Netlify : dernier build OK
[ ] Backup Git + zip local
```

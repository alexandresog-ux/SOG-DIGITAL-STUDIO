# Setup dashboard Looker Studio — SOG Digital Studio

**Objectif P0.4** : un lien en signet qui répond chaque lundi : *combien de leads, d'où, quelle conversion ?*  
**Durée** : ~45 min une fois · **Coût** : 0 €

---

## Étape 1 — Vérifier GA4 (5 min)

1. [analytics.google.com](https://analytics.google.com) → propriété **SOG Digital Studio**
2. **Admin → Flux de données → Web** → confirmer l'URL et l'ID **`G-NDEDPK1FCH`**
3. **Administrer → Définitions personnalisées → Événements** : vérifier que ces events arrivent (même avec 0 pour l'instant) :
   - `click_whatsapp` · `click_project_link` · `click_social`
   - `form_submit_start` · `form_submit_success` · `form_submit_error`
4. **Définitions personnalisées → Conversions** : marquer comme conversion :
   - `click_whatsapp` ✅
   - `form_submit_success` ✅

> Si un event est absent : déclencheur manuel — ouvrir le site, cliquer WhatsApp, soumetre le formulaire (honeypot vide), recharger GA4 → Rapport en temps réel.

---

## Étape 2 — Créer le rapport (25 min)

1. Ouvrir [lookerstudio.google.com](https://lookerstudio.google.com) → **Créer → Rapport vide**
2. **Ajouter une source de données → Google Analytics** → autoriser → choisir **SOG Digital Studio** → **Ajouter au rapport** → *Ajouter en lecture seule*
3. Créer **5 pages** (onglets en bas) :

| Page | Visez (champ) | Type de graphique |
|------|---------------|-------------------|
| **1 · Synthèse** | Utilisateurs, Sessions, Sessions / utilisateur | 3 cartes (scorecards) |
| **2 · Trafic** | Date (axe X) · Sessions (barres) | Histogramme |
| **3 · Sources** | Session source / medium · Sessions | Tableau (triez décroissant) |
| **4 · Leads** | Événement (nom) · Nombre d'événements — filtre : `click_whatsapp`, `form_submit_success` | Tableau + jauge (taux) |
| **5 · Entonnoir** | Étapes : Sessions → `form_submit_start` → `form_submit_success` + `click_whatsapp` | Entonnoir (Si disponible) ou barres empilées |

4. **Filtre permanent** (icône filtre → ajouter au rapport) : `Nom de l'événement` ≠ `(not set)`
5. **Style** : thème sombre si envie · titre « SOG — Pilotage leads »
6. **Partager → Lien d'accès** (personnes avec le lien → lecteur) → **coller ce lien ici** :

```
Lien dashboard : ___________________________________
```

---

## Étape 3 — Signet + rappel (5 min)

1. **Enregistrer** le rapport → nommer `SOG — Pilotage leads`
2. Épingler dans les favoris Google
3. Ajouter le lien en favori du navigateur (dossier « Business »)
4. **Rappel** : chaque **lundi 9h**, ouvrir → remplir le tableau ci-dessous

---

## Étape 4 — Tableau KPI hebdo (à remplir chaque lundi)

Copier dans `BILAN_30J.md` ou une Google Sheet :

| Semaine | Sessions | Leads WA | Leads form. | Taux conv. | Articles | Posts | Clients | CA (FCFA) |
|---------|----------|----------|-------------|------------|----------|------|---------|-----------|
| S1 | | | | | | | | |
| S2 | | | | | | | | |
| S3 | | | | | | | | |
| S4 | | | | | | | | |
| **Cible** | **800/mois** | **≥15/mois** | **≥8/mois** | **≥3 %** | **2/mois** | **24/mois** | **2–4/mois** | **≥1,6M** |

**Formule taux** : `(Leads WA + Leads form) / Sessions × 100`

---

## Dépannage

| Problème | Solution |
|----------|----------|
| Source GA4 absente | Vérifier que tu es propriétaire du compte Google associé au site |
| Events à 0 partout | Temps de latence GA4 (24–48 h) · tester en temps réel d'abord |
| Entonnoir indisponible | Remplacer par 3 scorecards empilés |
| Rapport vide après partage | Partage → « Quiconque a le lien → lecteur » |

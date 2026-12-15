# CRM OPÉRATIONNEL — SOG Digital Studio
**Commercial B2B** · Pipeline leads · MAJ : décembre 2026 · Fichier data : `CRM_LEADS.csv`

---

## 1. Colonnes (source : `PLAN_COMMERCIAL.md` §8)

```
Date | Nom | Source | Besoin | Palier | Devis | Relance | Status | CA | Notes
```

| Colonne | Règle de saisie |
|---|---|
| **Date** | Date de 1er contact (AAAA-MM-JJ) |
| **Nom** | Client / entreprise — `EXEMPLE` prefix = ligne à remplacer |
| **Source** | `WhatsApp · Formulaire · Google · Instagram · Facebook · Recommandation · LinkedIn · Site` |
| **Besoin** | 3–5 mots max (ex. « Vitrine + WhatsApp ») |
| **Palier** | `Vitrine Express · Vitrine Pro · E-commerce · Sur-mesure` |
| **Devis** | Montant proposé en FCFA (vide = pas encore envoyé) |
| **Relance** | Prochaine relance planifiée (`J+2`, `J+5`, date) |
| **Status** | `Nouveau → Qualifié → Devis envoyé → Négociation → Gagné / Perdu` (+ `Relancé`) |
| **CA** | Montant final signé (rempli uniquement en `Gagné`) |
| **Notes** : contexte, objections, prochaine action |

## 2. Mettre le pipeline en place (10 min)

### Option A — Google Sheets (recommandé, gratuit)
1. [sheets.new](https://sheets.new) → nommer **« SOG — CRM Leads »**.
2. Fichier → Importer → `CRM_LEADS.csv` (remplacer la feuille, séparateur virgule).
3. Colonne **Status** : Données → Validation des données → Liste de valeurs → coller les 7 statuts.
4. Filtres : Data → Créer un filtre sur Status ; figer la ligne 1.
5. Coloration conditionnelle : `Gagné` = vert, `Perdu` = rouge, `Devis envoyé` = bleu.
6. Partager → Modifier → lien (accès = vous seul au début).

### Option B — Notion
1. Nouvelle base → Importer `CRM_LEADS.csv` (Notion crée les colonnes).
2. Status = propriété *Select* avec les 7 options ; CA = *Number* (format FCFA).
3. Vue *Board* groupée par Status = pipeline visuel ; vue *Table* pour la saisie.

### Option C — Sans outil (dépannage)
Le fichier `CRM_LEADS.csv` s'ouvre dans Excel/WPS — suffisant tant que < 20 leads/mois.

## 3. Routine hebdo (15 min, chaque lundi)

1. **Nouveaux leads** (GA4 semaine : `form_submit_*`, clics WA) → 1 ligne par lead dans les 2 h du contact.
2. **Relances** : filtrer `Relance` = cette semaine → appliquer les scripts `RELANCE.md` (J+2 / J+5 / J+10).
3. **Pipeline** : toute ligne sans action depuis 7 j = bouger (relancer ou passer `Perdu` avec raison en Notes).
4. **Revue** : compter `Devis envoyé` → taux de conversion → si < 30 %, revoir l'offre/prix (voir `STRATEGIE.md` §9).

## 4. Lier le CRM aux autres systèmes

| Système | Lien |
|---|---|
| WhatsApp Business | Labels `Lead / Devis envoyé / Gagné / Perdu` = mêmes statuts (`RELANCE.md` §5) |
| GA4 / Looker | Colonnes Source/CA rapprochées des événements (`LOOKER_SETUP.md`) |
| Relances | Cadence J+0/2/5/10 (`RELANCE.md`) — la colonne **Relance** porte la date cible |
| Facturation | `CA` en `Gagné` → facture + acompte 50 % (`CONTRAT.md`) |

> **10 lignes minimum** : le CSV de départ contient 3 clients réels (Gagné) + 7 lignes `EXEMPLE` — remplacez-les par vos vrais leads au fil de la semaine.

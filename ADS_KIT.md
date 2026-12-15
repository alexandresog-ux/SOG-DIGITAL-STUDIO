# KIT ADS — Test campagne 50 000 FCFA
**Growth Marketer** · **CONDITIONNEL** : ne lancer **que si** conversion hero/form ≥ 2 % sur 14 jours · MAJ : décembre 2026

---

## 0. Le verrou : mesurer le seuil avant de dépenser

**Taux de conversion site** = (clics WhatsApp + soumissions formulaire) ÷ sessions GA4, sur **14 jours glissants**.

| Où regarder | Comment |
|---|---|
| GA4 → Rapports → Acquisition → Trafic | Sessions (dénominateur) |
| GA4 → Événements | `click_wa` (ou clics wa.me via événement équivalent) + `form_submit_success` |
| Calcul | (WA + form) ÷ sessions × 100 |

- **≥ 2 %** → lancer le test (ce kit).
- **< 2 %** → **ne pas dépenser** : corriger d'abord le hero (`AB_TEST_HERO.md`), les prix/FAQ, la vitesse. Une annonce qui pousse vers une page qui convertit mal = cash brûlé.
- Re-mesurer après chaque changement majeur du site.

## 1. Paramètres de la campagne test (50 000 FCFA)

| Choix | Recommandation |
|---|---|
| **Plateforme** | Meta (Facebook + Instagram) — meilleur reach PME Afrique francophone ; Google Search en 2e temps |
| **Durée** | 7 jours (pas plus — on décide sur données, pas sur l'habitude) |
| **Budget** | 50 000 FCFA / 7 j ≈ **7 150 FCFA/jour** |
| **Objectif** | Messages WhatsApp (conversions directes) ou Trafic vers `pack-croissance.html` |
| **Public 1**** | Cotonou + 50 km · 25–55 ans · intérêts : entrepreneuriat, e-commerce, marketing digital, Mobile Money |
| **Public 2** (si budget) | Diaspora / Afrique francophone (Abidjan, Lomé, Accra, Dakar) · intérêts : business en ligne |
| **Créa** | 2 visuels + 1 vidéo court (≤ 15 s) : avant/après chiffrés (Aïcha/SOG Market) + prix pack |
| **CTA** | « WhatsApp » — texte : *« Vitrine pro livrée en 7 j · à partir de 250k · réponse < 2 h »* |
| **Landing** | `pack-croissance.html` (déjà trackée : `view_pack_croissance`, `pack_croissance_cta`) |

## 2. Messages prêts à coller

**Accroche A (preuve)** :
> Votre entreprise existe-t-elle vraiment sans site ? 🌐 Vitrine pro livrée en 3–7 jours, prix affiché (250–350k FCFA). Réponses WhatsApp < 2 h. Devis gratuit 👇

**Accroche B (pack)** :
> Tout inclus pour lancer : site + Google + chatbot + 3 mois de maintenance = **499 000 FCFA** (valeur 620k). Acompte 50 %, Mobile Money accepté. C'est prêt 👇

**Réponse type DM** (dans le kit relance) : reprendre `PLAN_COMMERCIAL.md` §A–D.

## 3. Tableau de bord du test (à remplir)

| Jour | Spend | Clics | WhatsApp reçus | Formulaires | CA signé | CPA |
|---|---|---|---|---|---|---|
| J1–J7 | /50 000 | | | | | |
| **Total** | | | | | | |

**Décision à J+8** :
- **≥ 2 leads signés (CA ≥ 500k)** → ROI ≥ 1 : continuer 7 j de +, puis scaler à 100k/mois (palier P1 `STRATEGIE.md` §9).
- **Leads mais 0 signature** → problème d'offre/close (pas de pub) : revoir devis/relances.
- **0 lead** → créa ou public à refaire **une fois** ; sinon arrêt définitif du test.

## 4. Règles
- Budget max test : **50 000 FCFA une fois** — pas de « encore 5 jours » sans signé.
- Ne jamais promettir dans l'annonce ce que le site ne tient pas (prix, délai).
- Tracking : vérifier `view_pack_croissance` dans GA4 le lendemain du lancement.

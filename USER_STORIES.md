# USER STORIES & CUSTOMER JOURNEY — SOG Digital Studio
**Product Manager** · Lead = visiteur intéressé (WhatsApp ou formulaire) · MAJ : décembre 2026

---

## 1. Customer journey — parcours A : « WhatsApp-first » (le plus fréquent)

| Étape | Ce que vit le lead | Signal / outil | Moment de vérité |
|---|---|---|---|
| **1. Découverte** | Trouve le site via Google (blog/SEO), social, ou recommandation | GA4 `session_start`, source | Le hero doit promettre + prouver en < 3 s |
| **2. Hésitation** | Scanne prix, projets live, avis ; vérifie que c'est une vraie boîte | Sections pricing / projects / témoignages | **Prix affichés** = réduction de l'anxiété n°1 |
| **3. Contact WA** | Clic sur 💬 → WhatsApp s'ouvre déjà pré-rempli (`wa.me?text=…`) | GA4 `click_wa` | Réponse humaine **< 2 h** (hors nuit) |
| **4. Cadrage** | Pose 3–5 questions (délai, prix, process) — bot ou humain | SOG Bot (démo) + humain | Qualifier : secteur, urgence, budget ± |
| **5. Devis** | Reçoit un devis écrit en 24 h (offre choisie, périmètre, délai) | `PLAN_COMMERCIAL.md` | Devis = prix ferme + options, pas un fourchette vague |
| **6. Décision** | Compare, repousse, ou signe | Relance J0/J2/J5 (`RELANCE.md`) | Acompte 50 % = engagement |
| **7. Livraison** | Voit son site se construire (points d'étape), formation à la livraison | `CONTRAT.md`, check-list | Livré dans les délais annoncés |
| **8. Fidélisation** | Maintenance, évolution, **témoignage J+7** | `MAINTENANCE.md` | Le passage au récurrent = le vrai business |

## 2. Customer journey — parcours B : « Formulaire »

1. Clic CTA « Obtenir mon devis » → scroll vers `#contactForm` (GA4 `cta_click`).
2. **Au premier focus** : EmailJS se charge en différé (perf) — le lead ne sent rien.
3. Remplit : nom, email, type de projet, message. **Honeypot** intercepte les bots (GA4 silencieux).
4. Submit → « Envoi en cours… » → succès : « ✓ Message envoyé ! Réponse sous 2 h. » (GA4 `form_submit_success`).
5. Copie du lead dans la **boîte mail** (EmailJS → gmail) → suite identique au parcours A à partir de l'étape 4.
6. Échec → message d'erreur + rappel WhatsApp (le lead n'est jamais bloqué).

> **Règle produit** : les deux parcours convergent vers le même pipeline (boîte mail → relance → devis). Aucun lead ne doit dépendre d'un seul canal.

---

## 3. User stories (priorisées MoSCoW)

### US-1 — Trouver l'offre et le prix sans parler à personne · **Do**
- **En tant que** visiteur pressé, **je veux** voir les 3 offres avec leurs prix et inclus/exclus, **afin de** décider si mon budget correspond en moins de 60 s.
- **Critères d'acceptation** : section pricing visible depuis le hero ; 3 paliers + price-guarantee ; FAQ tarifs ouvrable ; test E2E « nav Tarifs → pricing » ✓.

### US-2 — Être rappelé/vu répondre en moins de 2 h · **Do**
- **En tant que** lead chaud, **je veux** une réponse rapide et humaine sur WhatsApp, **afin de** ne pas aller voir le concurrent.
- **Critères d'acceptation** : bouton WA partout (hero, nav, fin de page, footer) ; message pré-rempli contextualisé ; SLA < 2 h acté dans `RELANCE.md` ; alerte GA4 si > 4 h (suivi manuel au début).

### US-3 — Prouver que le studio livre vraiment · **Do**
- **En tant que** sceptique, **je veux** cliquer sur des projets live et lire des résultats chiffrés, **afin de** croire à la promesse.
- **Critères d'acceptation** : ≥ 3 projets avec lien live + desc ; blocs témoignages avant/après chiffrés (US-7 de P1.7) ; 1 étude de cas détaillée (`case-study-*.md`).

### US-4 — Envoyer un brief structuré en 2 min · **Do**
- **En tant que** client, **je veux** un formulaire court (nom, email, type, message) avec honeypot, **afin de** démarrer sans friction.
- **Critères d'acceptation** : 4 champs max ; validation native ; états succès/erreur explicites ; EmailJS chargé au focus (perf) ; honeypot testé en E2E.

### US-5 — Comprendre le process et les délais avant de payer · **Should**
- **En tant que** client, **je veux** savoir ce qui se passe entre l'acompte et la mise en ligne, **afin de** me sentir en contrôle.
- **Critères d'acceptation** : FAQ process (combien d'étapes, quel délai) ; contrat lisible (`CONTRAT.md`) ; étapes visibles dans le devis.

### US-6 — Obtenir une réponse immédiate hors horaires · **Should**
- **En tant que** visiteur la nuit, **je veux** que le chatbot réponde aux questions fréquentes (prix, délais, services), **afin de** rester engagé jusqu'au matin.
- **Critères d'acceptation** : SOG Bot couvre tarifs/services/paiement/contact ; renvoie toujours vers WA humain ; GA4 `chat_open` + `chat_reply`.

### US-7 — Laisser un témoignage en 30 s après livraison · **Should**
- **En tant que** client satisfait, **je veux** un lien de feedback simple (avant/après chiffré), **afin d'aider** le studio sans y penser.
- **Critères d'acceptation** : demande auto à J+7 (`RELANCE.md`) ; format avant/après ; 2 témoignages intégrés au site (P1.7).

### US-8 — Suivre ses propres KPI sans outil payant · **Could**
- **En tant que** fondateur, **je veux** un tableau unique (sessions, leads WA, leads form, signés), **afin de** décider chaque semaine sur des chiffres.
- **Critères d'acceptation** : GA4 → Looker (`LOOKER_SETUP.md`) ; revue hebdo ; objectifs dans `BILAN_30J.md`.

---

## 4. Backlog lié (raccourcis)
| Story | Dépend de | Ticket plan |
|---|---|---|
| US-3, US-7 | Témoignages chiffrés | P1.7 |
| US-8 | Looker | P1.3 / `LOOKER_SETUP.md` |
| US-6 | Chatbot (live) | fait (site.js) |
| CRM pipeline | US-2, US-4 | P1.6 |

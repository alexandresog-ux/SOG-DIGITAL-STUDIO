# Processus de relance J+2 — Leads formulaire & WhatsApp

**Phase C5** · Objectif : récupérer les prospects froids → taux de réponse +30 %

---

## Règles

| Élément | Règle |
|---------|-------|
| Délai 1re réponse | **< 2 heures** (objectif affiché sur le site) |
| Relance J+2 | Si aucune réponse à J+0, on relance à **J+2** |
| Relance J+5 | Optionnelle, ton différent (preuve / urgence douce) |
| Canal | WhatsApp de préférence (ouverture > 80 %) |
| Max relances | 2, puis passage en liste « à réactiver » mensuelle |

---

## Modèles de messages

### J+0 — Réponse initiale (formulaire EmailJS reçu)

```
Bonjour {Prénom}, merci pour votre message 👋

Je suis Alexandre (SOG Digital Studio).
Pour bien cadrer votre projet, j'aurais besoin de préciser :

1. Votre activité / secteur
2. Ce que vous voulez exactement (site, boutique, app…)
3. Votre budget approximatif (même une fourchette)

Je vous réponds avec une proposition claire sous 24h.
Bonne journée,
Alexandre SOGNON
```

### J+2 — Relance 1 (si silence)

```
Bonjour {Prénom}, je me permets de revenir vers vous au sujet de votre projet digital.

Si le timing n'est pas bon, pas de souci — dites-le moi simplement 🙂

Sinon, un échange de 10 min sur WhatsApp suffit pour vous donner une fourchette de prix et un délai réalistes.

Au plaisir,
Alexandre — SOG Digital Studio
```

### J+5 — Relance 2 (preuve sociale)

```
Bonjour {Prénom}, petit up sur mon message précédent.

Au passage, voici 2 réalisations live qui pourraient vous inspirer :
• aichastore.netlify.app
• sogmarket.netlify.app

Si vous préférez, je peux aussi vous envoyer la checklist « 10 erreurs qui tuent un site » (gratuite).

Dites-moi simplement « oui » 👍
Alexandre
```

### J+5 variante — Urgence douce (si budget identifié)

```
Bonjour {Prénom}, une petite note : mon planning de production se remplit pour le mois prochain.

Si vous souhaitez démarrer votre {type de projet} dans les meilleurs délais, je vous propose de bloquer un créneau cette semaine — devis ferme en 24h, sans engagement.

Quel jour vous arrange ?
Alexandre
```

### Réactivation mensuelle (listes froides > 30 j)

```
Bonjour {Prénom}, ça fait un moment qu'on s'est écrit au sujet de votre projet.

Deux nouvelles choses côté SOG Digital Studio :
• Pack Vitrine Pro à partir de 250 000 FCFA (livraison 3-7 j)
• Audit gratuit de présence digitale (5 actions concrètes)

Vous en avez toujours besoin ?
Alexandre
```

---

## Checklist d'exécution (chaque jour ouvré)

- [ ] Voir les nouveaux `form_submit_success` (GA4 ou EmailJS inbox)
- [ ] Répondre en < 2h (ou moter « Reçu, réponse sous 2h »)
- [ ] Noter dans un tableau (Google Sheets) : Nom / Date lead / Étape (J0-J2-J5) / Réponse ?
- [ ] Relancer tous les J+2 sans réponse
- [ ] Compter : leads reçus, réponses, devis envoyés, clos → KPI hebdo

---

## Tableau de suivi minimal (Google Sheets)

| Colonne | Exemple |
|---------|---------|
| Date | 2026-12-13 |
| Nom | Kofi M. |
| Source | Formulaire / WhatsApp / Referral |
| Type projet | Boutique e-commerce |
| Étape | J+2 relancé |
| Réponse | Oui / Non / En attente |
| Devis envoyé | Oui / Non |
| Statut | Lead / Devis / Gagné / Perdu |

---

## Activation WhatsApp Business (P0.5) — ~1 h, une fois

Les 3 templates ci-dessus sont les livrables « prêts » ; voici l'activation sur le téléphone.

### 1. Profil (WhatsApp Business gratuit, Play Store / App Store)
- Nom : **SOG Digital Studio**
- Description : *Sites web, e-commerce & automatisation IA — Cotonou. Devis sous 24h.*
- Adresse : Cotonou, Bénin · Horaires : Lun–Sam 8h–19h
- Lien du site : `https://sog-digital-studio.netlify.app`
- Photo : `Logo_circulaire_SOG_Digital_Studio.png`

### 2. Messages d'accueil (Business tools → Greeting message / Away message)
- **Accueil** : `Bonjour ! Bienvenue chez SOG Digital Studio 👋 Décrivez votre projet en quelques mots, je réponds sous 2h ouvrées avec une première fourchette de prix.`
- **Hors horaires** : `Merci pour votre message ! Je réponds demain matin dès 8h. En attendant, voici nos formules : Vitrine dès 250 000 FCFA · E-commerce dès 600 000 FCFA.`

### 3. Quick replies (raccourcis → coller les templates d'un clic)
| Raccourci | Contenu |
|-----------|---------|
| `/j0` | Modèle **J+0 — Réponse initiale** (ci-dessus) |
| `/j2` | Modèle **J+2 — Relance 1** |
| `/j5` | Modèle **J+5 — Preuve sociale** |
| `/offre` | Les 3 formules + lien checklist gratuite |

### 4. Catalogue (Business tools → Catalogue) — à jour
| Produit | Prix | Description courte |
|---------|------|--------------------|
| Vitrine Pro | 250 000 – 350 000 FCFA | Site vitrine 5-8 pages, mobile-first, livraison 3-7 j |
| E-commerce | 600 000 – 900 000 FCFA | Boutique en ligne, Mobile Money, gestion commandes |
| Sur-mesure & Apps | dès 1 000 000 FCFA | Plateformes, automatisations IA, apps sur mesure |

Lien catalogue à coller dans les relances : WhatsApp → Partager → lien du catalogue.

### 5. Labels de suivi (Business tools → Labels)
Créer : `Lead`, `Devis envoyé`, `Gagné`, `Perdu` — coller aux colonnes du tableau Google Sheets.

### 6. Vérification finale
- [ ] Profil complet (photo, description, site)
- [ ] Greeting + Away messages actifs
- [ ] 4 quick replies testés (envoi à soi-même)
- [ ] 3 produits au catalogue avec prix
- [ ] 4 labels créés
- [ ] Séquence J+0/J+2/J+5 exécutée sur les 5 premiers leads

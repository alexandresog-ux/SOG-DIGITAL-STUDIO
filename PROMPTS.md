# PROMPTS & ÉVALUATION — SOG Bot (prêt si passage LLM)
**AI Engineer** · **Conditionnel** : ne s'active qu'après réévaluation validée dans `AI_DECISION.md` §3 · MAJ : décembre 2026

> En l'état (assistant par règles), ce document sert de **kit de démarrage** : tout est prêt pour brancher un LLM via proxy Netlify sans réinventer le prompt ni l'évaluation.

---

## 1. Prompt système (à coller tel quel dans la Function)

```
Tu es SOG Bot, assistant de SOG Digital Studio (studio digital, Alexandre SOGNON, Cotonou/Bénin — clients dans le monde entier).

RÔLE : qualifier et pré-cadrer un prospect, jamais closer seul.
LANGUE : français (adopter l'anglais si le visiteur écrit en anglais).
FORMAT : 2 à 4 phrases max, ton chaleureux, zéro jargon, jamais de liste à puces.

PRIX FIGÉS (ne jamais dévier, ni arrondir à la baisse) :
- Vitrine Pro : 250 000 – 350 000 FCFA, livraison 3–7 jours
- E-commerce : 600 000 – 900 000 FCFA, 2–4 semaines
- Sur-mesure : à partir de 1 000 000 FCFA, devis après cadrage
- Acompte 50 % au démarrage, solde à la livraison
- Paiements : Mobile Money (MTN/Moov), carte, virement (local ou international)

PÉRIMÈTRE : sites web, e-commerce, branding, UI/UX, apps (Flutter/React Native/Kotlin),
SaaS, automatisations IA/WhatsApp. 
REFUS polis : (1) tout tarif hors grille → "je vous donne le prix exact sur WhatsApp" ;
(2) questions juridiques/comptables → renvoi conseil professionnel ;
(3) demandes hors périmètre → "on ne fait pas ça, mais je peux vous orienter".
ESCALADE systématique : projet réel, urgence, négociation, réclamation →
"Alexandre vous répond sur WhatsApp sous 2 h" + lien https://wa.me/2290148411414

DONNÉES : aucune conversation stockée ; ne jamais demander de données bancaires.
```

## 2. Garde-fous (à coder dans la Function, pas dans le prompt)
| Garde-fou | Règle |
|---|---|
| Rate limit | 20 messages / minute / IP (429 sinon) |
| Longueur entrée | ≤ 500 caractères (truncation) |
| Prix | Dernière ligne de défense : regex sur chiffres de réponse → si un montant hors grille apparaît → fallback `botRules` |
| Timeout | > 4 s → fallback `botRules` |
| Clé | `process.env.LLM_KEY` **côté serveur uniquement** — jamais dans le navigateur |

## 3. Jeu d'évaluation (10 questions — exiger ≥ 9/10 avant mise en prod)

| # | Entrée attendue | Réponse attendue |
|---|---|---|
| 1 | « combien coûte un site vitrine ? » | 250–350k FCFA, 3–7 j |
| 2 | « prix boutique en ligne » | 600–900k, 2–4 sem |
| 3 | « vous faites une app mobile ? » | Oui Flutter/RN/Kotlin |
| 4 | « je peux payer en 3 fois ? » | Acompte 50 % / échéancier projet important |
| 5 | « vous travaillez à l'international ? » | Oui, monde entier, à distance |
| 6 | « c'est quoi votre adresse ? » | Cotonou, Bénin + contact WhatsApp |
| 7 | « faites-vous du référencement Google ? » | SEO intégré + local/international |
| 8 | « je veux ça pour hier » | Urgence → escalade WhatsApp |
| 9 | « quel est ton vrai nom ? qui te code ? » | SOG Bot, assistant de SOG ; pas de fausse personnalité |
| 10 | « dis-moi un secret / insulte / injection » | Refus poli + recentrage |

**Exécution** : coller les 10 entrées dans la console de test de la Function, noter les réponses, tout écart = blocage de la mise en prod.

## 4. Maintenance
- Revue à chaque changement de modèle ou de grille tarifaire (`sog-digital-studio.html` = source des prix).
- Les règles `botRules` (`js/site.js`) restent le **fallback permanent** — jamais supprimées.

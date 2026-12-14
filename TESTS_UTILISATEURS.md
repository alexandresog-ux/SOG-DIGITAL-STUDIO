# Protocole de tests utilisateurs légers — SOG Digital Studio

**Phase D6** · 5 participants · ~2 h de préparation + 1 h de passations

---

## Objectif

Valider que le parcours visiteur → WhatsApp / formulaire est compris, fluide, et inspirant confiance. **Pas** un test de design esthétique : on teste la **compréhension et l’action**.

---

## Recrutement (5 profils)

| # | Profil | Pourquoi |
|---|--------|----------|
| 1 | Entrepreneur local (commerce, resto) | Cible principale |
| 2 | Commerçant e-commerce / boutique | Cible pack E-commerce |
| 3 | Cadre / prestataire de services | Cible Vitrine Pro |
| 4 | Jeune actif digito (18-28 ans) | Usage mobile natif |
| 5 | Non-initié « peu à l’aise en ligne » | Test d’accessibilité |

**Où recruter** : WhatsApp proche, communautés Facebook Cotonou/Lomé, clients passés, LinkedIn.
**Incitation** : audit gratuit de leur site / 10 000 FCFA mobile money / tirage au sort.

---

## Setup

- [ ] URL de test : site en ligne (Netlify) + `checklist.html`
- [ ] Ordinateur **et** smartphone (4G réelle si possible)
- [ ] Enregistrement écran (optionnel) ou notes manuelles
- [ ] Grille d’observation prête (ci-dessous)
- [ ] 30 min par participant max

---

## Scénario (à lire tel quel)

> « Vous avez entendu parler de SOG Digital Studio, un studio qui crée des sites web à Cotonou. Je vais vous donner accès à leur site. Agissez comme si vous étiez intéressé pour votre propre activité. »

### Tâches

| # | Tâche | Succès observable |
|---|-------|-------------------|
| T1 | En 10 s, dites-moi ce que fait cette entreprise | Réponse inclut : sites / digital / services |
| T2 | Trouvez combien coûte un site vitrine | Atteint `#pricing` ou lit le prix 250-350k |
| T3 | Vous voulez une boutique en ligne : que faites-vous ? | Clic CTA e-commerce ou WhatsApp |
| T4 | Contactez-les pour un devis (à votre façon) | WhatsApp **ou** formulaire rempli |
| T5 | (Mobile) Ouvrez le menu et allez aux Tarifs | Navigation fluide, pas de bug |
| T6 | (Optionnel) Posez une question au chatbot | Ouvre SOG Bot, obtient une réponse |

---

## Grille d’observation

| Critère | 1 (nul) | 2 | 3 | 4 | 5 (parfait) |
|---------|---------|---|---|---|-------------|
| Compréhension de l’offre (T1) | | | | | |
| Trouve les tarifs (T2) | | | | | |
| Suit le CTA approprié (T3) | | | | | |
| Réussit le contact (T4) | | | | | |
| Navigation mobile (T5) | | | | | |
| Confiance perçue (globale) | | | | | |

**Notes libres par tâche** : où il a hésité, ce qu’il a dit, temps approximatif.

### Questions de fin (verbatim)

1. « Qu’est-ce qui vous a le plus rassuré ? »
2. « Qu’est-ce qui vous a freiné ou surpris ? »
3. « Si vous deviez retenir une seule chose, ce serait… ? »
4. « Un truc à améliorer en une phrase ? »

---

## Critères de succès (go / no-go)

| Seuil | Verdict |
|-------|---------|
| ≥ 4/5 trouvent les tarifs en < 30 s | OK pricing |
| ≥ 4/5 réussissent le contact | OK conversion |
| Note moyenne confiance ≥ 4 | OK preuve |
| ≥ 2 freins identifiés sur 5 | **À corriger avant campagne ads** |

---

## Plan d’action post-test

1. **Jour même** : synthèse brute (tableau rempli + verbatims)
2. **J+1** : classer les freins par fréquence × gravité
3. **J+2** : top 3 correctifs dans le backlog (P0 = bloquant conversion)
4. **J+7** : re-test léger des 3 correctifs sur 2 participants

---

## Checklist logistique

- [ ] 5 participants confirmés + rappel J-1
- [ ] Lien de test et checklist.html accessibles sans login
- [ ] GA4 actif pour voir les paths réels ensuite
- [ ] Fiches participants (nom, profil, device)
- [ ] Compte-rendu type prêt à remplir

# A/B test — Hero (Phase F7)

**Date** : 13 décembre 2026  
**Hypothèse** : une accroche plus concrète et orientée résultat augmente le taux de clic WhatsApp / formulaire.

---

## Variantes

### Variante A — ACTUELLE (contrôle)
**Titre** :  
> Votre business, transformé en marque digitale.

**Sous-titre** :  
> Sites web, e-commerce, branding et automatisations IA — pour les entreprises qui veulent dominer leur marché.

**CTA** : 💬 Démarrer un projet · Explorer nos services

---

### Variante B — RÉSULTAT + PREUVE
**Titre** :  
> Un site qui convertit en 3 à 7 jours — pas en 3 mois.

**Sous-titre** :  
> Vitrines, boutiques et automatisations livrées clés en main pour les entreprises ambitieuses, partout dans le monde. Devis gratuit sous 24h.

**CTA** : 💬 Obtenir mon devis gratuit · Voir les tarifs

---

### Variante C — SPÉCIFIQUE LOCAL (optionnel)
**Titre** :  
> Le digital premium de Cotonou, au prix des PME.

**Sous-titre** :  
> SOG Digital Studio crée des sites qui rassurent vos clients et remplissent votre WhatsApp. 6+ projets live.

**CTA** : 💬 Parler à Alexandre · Voir nos réalisations

---

## Méthode

| Élément | Détail |
|---------|--------|
| Métrique primaire | Taux clic `click_whatsapp` / sessions hero |
| Métrique secondaire | Clics CTA services, scroll depth, `form_submit_start` |
| Taille min. | ~200–300 sessions / variante (ou 2 semaines) |
| Outil | GA4 A/B (ou test manuel : 1 semaine A, 1 semaine B) |
| Audience | Tout trafic organique + social (pas d'ads pour biais) |

### Calcul rapide
```
Taux conversion = (clics WA + submits form) / sessions
Ex : 12 leads / 400 sessions = 3,0 %
```

---

## Implémentation manuelle (sans outil d'A/B)

1. **Semaine 1** : hero A en prod → noter GA4.
2. **Semaine 2** : passer hero B (modifier `sog-digital-studio.html` + `css/site.css` si besoin) → noter.
3. Comparer taux + qualitative (messages WhatsApp reçus).
4. Garder le gagnant ; archiver l'autre dans ce fichier.

**Variantes prêtes à coller** : voir § ci-dessus — champs `.hero-title` et `.hero-sub`.

---

## Décision (à remplir)

| Semaine | Variante | Sessions | Leads | Taux | Notes |
|---------|----------|----------|-------|------|-------|
| S1 | A | | | | |
| S2 | B | | | | |

**Gagnant** : ____ · **Date** : ____  
**Statut** : `en cours · terminé · archivé`

# Étude de cas — SOG Market

**Secteur** : Supermarché / retail multi-rayons · **Live** : [sogmarket.netlify.app](https://sogmarket.netlify.app)

---

## Contexte (Avant)

SOG Market voulait digitaliser un supermarché physique avec **plusieurs rayons** (électroménager, mode, luxe) :

| Problème | Impact |
|----------|--------|
| Pas de canal de vente en ligne | Ventes limitées aux horaires et au quartier |
| Gestion rayons sur Excel / papier | Stocks et prix désynchronisés |
| Accès vendeur / admin non protégé | Risque d’erreurs, pas d’historique |
| Expérience d’achat inégale entre rayons | Clients perdus entre les catégories |

**Objectif** : une **SPA e-commerce multi-rayons** avec panier intégré et **accès sécurisé par code PIN** — sans lourdeur d’un Shopify international.

---

## Livrable (Pendant)

| Élément | Détail |
|---------|--------|
| Architecture | SPA (Single Page Application) performante |
| Rayons | Électroménager · Mode · Luxe — navigation unifiée |
| Panier | Intégré, persistance, multi-rayons |
| Sécurité | Accès / espace protégé par **code PIN** |
| Design | Univers « premium », cohérent entre rayons |
| Délai | Livré pour mise en production rapide |

**Parcours client** : accueil multi-rayons → navigation catégorie → ajout panier → checkout → gestion côté admin (dashboard lié).

---

## Résultats (Après)

| Indicateur | Avant | Après |
|------------|-------|-------|
| Vente en ligne | 0 | Catalogue et panier disponibles 24/7 |
| Multi-rayons | Parcours physique uniquement | 3 rayons dans une seule expérience |
| Contrôle d’accès | Accès libre / papier | Code PIN |
| Vitesse d’achat | File d’attente, déplacements | Quelques taps mobile |
| Image de marque | Commerce de quartier | Supermarché « digital ready » |

**Point fort démontré** : la même équipe SOG a livré **dashboard back-office** associé ([Dashboard Seller](https://dasgboard-seller.netlify.app)) pour commandes, produits, clients et alertes stock.

---

## Avant / Après (résumé visuel)

```
AVANT                          APRÈS
─────────────────────          ─────────────────────
Rayons en magasin only  →     sogmarket.netlify.app
Panier papier / mémoire →     Panier SPA intégré
Pas d’accès structuré   →     Accès code PIN
Stocks approximatifs    →     Dashboard + alertes
Image « local »         →     Expérience multi-rayons pro
```

---

## Écosystème lié

| Composant | Rôle | Lien |
|-----------|------|------|
| SOG Market | Vitrine + panier client | sogmarket.netlify.app |
| Dashboard Seller | Back-office commandes/stocks | dasgboard-seller.netlify.app |
| Captures | Preuves portfolio | `sogmarket.png`, `Dashboard.png` |

---

## Leçons réutilisables

1. **Multi-rayons sans usine à gaz** : une SPA bien zonée > un CMS lourd pour un premier e-com
2. **PIN** = compromis intelligent entre simple et sécurisé (vs login complet)
3. **Coupler front + dashboard** vend mieux : le client voit l’outil complet, pas juste la vitrine
4. **Nom de domaine projet** : penser orthographe dès le déploiement (leçons de typo sur le lien dashboard)

---

## CTA

- Voir le site → [sogmarket.netlify.app](https://sogmarket.netlify.app)
- Voir le back-office → [dasgboard-seller.netlify.app](https://dasgboard-seller.netlify.app)
- Projet supermarché / multi-rayons ? → [WhatsApp](https://wa.me/2290148411414?text=Bonjour%2C%20je%20veux%20un%20site%20comme%20SOG%20Market) · [Devis](sog-digital-studio.html#pricing)

*Chiffres à compléter : CA en ligne / mois, nb commandes, taux de conversion panier.*

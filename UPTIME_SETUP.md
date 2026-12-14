# Surveillance uptime — SOG Digital Studio (P0.2)

**Objectif** : être prévenu en < 5 min si le site tombe.
**Effort** : ~10 min · **Coût** : 0 FCFA (plan free UptimeRobot, 50 moniteurs).
**Rôle** : Architecte Solution · Échéance : S1

---

## 1. Prérequis — site en ligne

Le deploy se fait **avant le push Git** (voir `DEPLOY.md` §2, option A) :

1. Aller sur [app.netlify.com/drop](https://app.netlify.com/drop)
2. Glisser le dossier **`SOG DIGITAL STUDIO`** (à jour, tel que sur le disque)
3. Noter l'URL obtenue : `https://XXXX.netlify.app`
4. (Optionnel) Netlify → *Site settings → Change site name* → `sog-digital-studio`
   → URL finale : `https://sog-digital-studio.netlify.app`

> HTTPS est automatique chez Netlify (certificat Let's Encrypt renouvelé).

## 2. Créer le moniteur UptimeRobot

1. Créer le compte : [uptimerobot.com](https://uptimerobot.com) → **Sign Up Free**
2. **Add New Monitor** avec ces valeurs exactes :

| Champ | Valeur |
|-------|--------|
| Monitor Type | `HTTPS` |
| Friendly Name | `SOG Digital Studio — accueil` |
| URL | `https://sog-digital-studio.netlify.app/` |
| Monitoring Interval | **5 minutes** |
| Alert Contacts | cocher l'email du compte (s'ajouter au premier envoi) |

3. **Create Monitor** → la pastille passe **vert « Up »** = moniteur actif.
4. (Optionnel, recommandé) 2ᵉ moniteur :
   - URL : `https://sog-digital-studio.netlify.app/sog-digital-studio.html`
   - Nom : `SOG — page principale directe`

## 3. Vérifier que l'alerte arrive

1. UptimeRobot → **Alert Contacts** → *Send Test Alert* sur l'email enregistré.
2. L'email reçu = chaîne d'alerte OK.
3. **Mobile** : activer les notifications push de l'app UptimeRobot (iOS/Android)
   → réception quasi instantanée même sans email ouvert.

## 4. Vérification du build en prod (une fois live)

Checklist `DEPLOY.md` §6 + ces points :

- [ ] `https://sog-digital-studio.netlify.app/` affiche la page d'accueil
- [ ] Cadre HTTPS (cadenas) présent, sans avis « non sécurisé »
- [ ] Formulaire : 1 envoi réel reçu sur `alexandresognon69@gmail.com`
- [ ] GA4 → *Temps réel* : le pageview apparaît (Measurement ID `G-NDEDPK1FCH`)
- [ ] Lien WhatsApp clic → WhatsApp s'ouvre (+229 01 48 41 14 14)
- [ ] Mobile : hamburger + CTA visibles
- [ ] Light mode : bascule thème OK
- [ ] `og-image.png` validé sur [opengraph.xyz](https://opengraph.xyz)

## 5. Intégration à la maintenance

| Fréquence | Action | Où |
|-----------|--------|-----|
| Hebdo | Consultrer les moniteurs + GA4/Looker | `MAINTENANCE.md` |
| À chaque incident | Consigner la cause + durée dans `MAINTENANCE.md` §journal | — |

---

**Statut P0.2** :
- [x] Guide + configuration prêts (ce document)
- [x] `netlify.toml` : redirect `/`, headers sécurité (X-Frame-Options, nosniff, Referrer-Policy)
- [ ] **Action utilisateur** : deploy Netlify (étape 1) + création du moniteur (étape 2)

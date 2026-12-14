# Guide de déploiement & configuration — SOG Digital Studio

**Date** : 13 décembre 2026 · Phases B1, B2, B5 du plan d'action

---

## 1. Structure du projet

```
SOG DIGITAL STUDIO/
├── sog-digital-studio.html   ← page unique (tout le site)
├── og-image.png              ← bannière réseaux sociaux 1200×630
├── aichastore.png            ← capture projet 1
├── sogmarket.png             ← capture projet 2
├── Dashboard.png             ← capture projet 3
├── pulseX9.png               ← capture projet 4
├── Banniere_SOG_Digital_Studio.png
├── Logo_circulaire_SOG_Digital_Studio.png
├── PLAN_ACTION.md            ← plan d'action validé
├── BENCHMARK.md              ← étude concurrentielle
└── DEPLOY.md                 ← ce fichier
```

---

## 2. Déploiement (Netlify — recommandé)

### Option A — Drag & drop (le plus rapide)
1. Aller sur [app.netlify.com/drop](https://app.netlify.com/drop)
2. Glisser le **dossier entier** `SOG DIGITAL STUDIO`
3. Netlify donne une URL du type `xxx.netlify.app`
4. (Optionnel) Settings → Site change name → `sog-digital-studio`

### Option B — GitHub + déploiement auto
```bash
cd "C:\Users\SOGNON ALEXANDRE\Desktop\Projets & Travail\SOG DIGITAL STUDIO"
git init
git add .
git commit -m "SOG Digital Studio — site v1"
# Créer le repo sur GitHub, puis :
git remote add origin https://github.com/VOTRE_USER/sog-digital-studio.git
git push -u origin main
```
Puis sur Netlify : **Add new site → Import from Git** → sélectionner le repo.
- Build command : *(vide)*
- Publish directory : `/` (racine)

### Option C — GitHub Pages
1. Repo GitHub → Settings → Pages → Branch `main` / root
2. Activer HTTPS

---

## 3. Google Analytics 4 (Phase B1)

### Créer la propriété
1. Aller sur [analytics.google.com](https://analytics.google.com)
2. **Admin → Créer une propriété** → nommer « SOG Digital Studio »
3. Fuseau : Africa/Abidjan · Industrie : Business & industrial
4. **Flux de données → Web** → URL du site (Netlify)
5. Copier le **Measurement ID** (format `G-XXXXXXXXXX`)

### Brancher sur le site
Déjà fait — Measurement ID actuel : **`G-NDEDPK1FCH`** (2 occurrences dans `sog-digital-studio.html`).

### Events déjà câblés (vérification dans GA4 → Comportement → Événements)

| Événement | Déclencheur |
|-----------|-------------|
| `click_whatsapp` | Tout clic sur un lien `wa.me` |
| `click_project_link` | Clic « Voir le site → » (Netlify) |
| `click_social` | Clic boutons footer (Facebook / email) |
| `form_submit_start` | Soumission formulaire (avec `project_type`) |
| `form_submit_success` | EmailJS OK |
| `form_submit_error` | EmailJS KO |

---

## 4. Dashboard Looker Studio (Phase B2)

1. Aller sur [lookerstudio.google.com](https://lookerstudio.google.com)
2. **Créer → Rapport vide**
3. Source de données → **Google Analytics** → autoriser → sélectionner la propriété SOG
4. Ajouter les vues utiles :
   - **Carte** : Utilisateurs, Sessions, Utilisateurs nouveaux
   - **Serie temporelle** : Sessions / jours
   - **Tableau** : Source de trafic (canaux)
   - **Tableau** : Événements (form_submit_success, click_whatsapp) → *conversion leads*
   - **Entonnoir** : Sessions → click_whatsapp + form_submit_start → form_submit_success
5. Partager → Lien en lecture seule → mettre le lien en signet

**KPIs à suivre chaque semaine**

| KPI | Formule / source | Cible 30 j |
|-----|------------------|------------|
| Sessions | GA4 Sessions | +20 % / mois |
| Leads WhatsApp | événement `click_whatsapp` | ≥ 15 / mois |
| Leads formulaire | `form_submit_success` | ≥ 8 / mois |
| Taux de conversion lead | (WA + form) / sessions | ≥ 3 % |

---

## 5. EmailJS (formulaire)

| Élément | Valeur actuelle | Où la trouver |
|---------|-----------------|---------------|
| Public Key | `mYWa9hvDiefcVm3aS` | EmailJS → Account → General |
| Service ID | `service_18wvdsk` | EmailJS → Email Services |
| Template ID | `template_sog` | EmailJS → Email Templates |

**Vérifier le template** : les variables attendues sont `from_name`, `from_phone`, `from_email`, `project_type`, `message`.

**Anti-spam** : un champ honeypot (`website`) est déjà intégré — ne pas le retirer.

---

## 6. Checklist avant mise en ligne

- [x] Remplacer `G-XXXXXXXXXX` par le vrai Measurement ID GA4 → `G-NDEDPK1FCH`
- [ ] Tester le formulaire (envoi réel + spam honeypot)
- [ ] Tester les liens WhatsApp (+229 01 48 41 14 14)
- [ ] Vérifier l'URL du projet Dashboard Seller si redéployé sans faute
- [ ] Ouvrir og-image.png sur [opengraph.xyz](https://opengraph.xyz) pour valider l'aperçu
- [ ] Mobile : menu hamburger, CTA, formulaire
- [ ] Light mode : bouton thème

---

## 7. Maintenance

| Fréquence | Action |
|-----------|--------|
| Hebdo | Consulter GA4 + Looker (leads, sources) |
| Mensuel | Mettre à jour les captures projets si refonte client |
| À chaque nouveau projet live | Ajouter carte projet + lien + capture |
| Trimestriel | Revoir tarifs vs BENCHMARK.md |

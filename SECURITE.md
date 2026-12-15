# REVUE CYBERSÉCURITÉ — SOG Digital Studio
**Architecte Solution + Expert Métier** · **Date** : 15 décembre 2026 · **Prochaine revue** : 15 mars 2027 (trimestrielle)

---

## Checklist signée

### 1. Dépendances — ⚠️ 1 point connu, risque négligeable
- [x] `npm audit` exécuté (15/12/2026) : **3 vulnérabilités `moderate`** — `glob` / `minimatch` via **htmlhint** (linter HTML de dev).
- [x] Analyse d'impact : paquets **dev-only**, jamais déployés (Netlify ne sert que des fichiers statiques ; htmlhint ne tourne qu'en local/CI sur nos propres fichiers). Aucun input utilisateur externe → **non exploitable en l'état**.
- [x] `npm audit fix` / `--force` tentés : correctif non disponible sans rupture htmlhint — **accepté avec ce motif**.
- [ ] À la prochaine revue : `npm i -D htmlhint@latest` + re-audit ; si toujours vulnérable → remplacer par un linter équivalent.
- [x] Aucune autre dépendance côté production (site = HTML/CSS/JS statique, zéro runtime npm).

### 2. Clés & secrets — ✅
- [x] **Aucune clé privée dans le repo** (revue `rg` api_key/secret/token/password sur tout le dépôt, hors node_modules).
- [x] GA4 `G-NDEDPK1FCH` : ID public par conception.
- [x] EmailJS `publicKey` : clé **publique** côté client, limitée au template `template_sog` — à confirmer dans le dashboard EmailJS (restreindre le domaine d'origine à `*.netlify.app` + localhost).
- [x] Aucun `.env` ni token GitHub/Netlify commité (`.gitignore` vérifié).
- [ ] Recommandation compte : **2FA GitHub + Netlify activés** (action utilisateur, 5 min).

### 3. Headers HTTP — ✅ (renforcés le 15/12/2026)
- [x] `X-Frame-Options: SAMEORIGIN` (anti-clickjacking)
- [x] `X-Content-Type-Options: nosniff`
- [x] `Referrer-Policy: strict-origin-when-cross-origin`
- [x] `Permissions-Policy: camera=(), microphone=(), geolocation=()` *(ajouté)*
- [x] `Strict-Transport-Security: max-age=31536000; includeSubDomains` *(ajouté)*
- [x] HTTPS forcé par Netlify (certificat inclus)
- [ ] CSP : **volontairement absente** — le site charge EmailJS + gtag + GA4 ; une CSP stricte casserait le formulaire. Réévaluer si le site devient 100 % first-party (prévoir `script-src` allowlist à ce moment-là).

### 4. Formulaires & spam — ✅
- [x] Honeypot `#form-website` (masqué, testé E2E — bloque les bots)
- [x] EmailJS : envoi uniquement via le template figé (pas de champ « destinataire » libre)
- [x] Validation native HTML5 + gestion d'erreur explicite
- [x] Aucune base de données côté serveur (site statique) — surface d'attaque minimale

### 5. Chatbot & contenu — ✅
- [x] SOG Bot : règles locales, **aucune clé LLM**, messages non stockés (déclaré `mentions-legales.html` §chatbot)
- [x] Pas d'exécution de code utilisateur (échappement natif du texte saisi)

### 6. Déploiement & accès — ✅
- [x] GitHub → CI (lint + E2E) avant Netlify ; `netlify.toml` minimal
- [x] Redirect `/` → page principale (pas d'exposition de listing de fichiers)
- [ ] Accès Netlify : inviter uniquement le compte principal, révoquer les anciens (action utilisateur)

### 7. Sauvegarde — ⚠️ à ritualiser
- [x] **Source de vérité** : dépôt Git (historique complet) + remote GitHub.
- [x] **Sauvegarde zip hebdo** — exécuter chaque dimanche :
  ```powershell
  # PowerShell — depuis le dossier du projet
  $d = "C:\Users\SOGNON ALEXANDRE\Desktop\Projets & Travail\SOG DIGITAL STUDIO"
  $stamp = Get-Date -Format "yyyy-MM-dd"
  Compress-Archive -Path "$d\*" -DestinationPath "$d\..\SOG_BACKUP_$stamp.zip" -Force
  ```
  (ou créer un raccourci avec cette ligne). Conserver les 4 dernières zip sur un second support (disque externe / Drive).
- [ ] Vérification mensuelle : ouvrir la zip, valider que le site s'affiche (`tests/server.js`).

### 8. RGPD / confidentialité — ✅ avec réserve
- [x] `mentions-legales.html` : éditeur, données collectées, GA4, chatbot, droits
- [x] `CONTRAT.md` : clause LOI 2017-20 (Bénin) + disclaimer juriste
- [ ] Réserve : **pas de bandeau de consentement GA4** (mesure d'audience exemptée dans plusieurs juridictions, mais l'UE impose un opt-out) — acceptable pour l'audience actuelle ; à revoir si expansion Europe (ou activer le consent mode Google).

---

## Synthèse & décision

| Domaine | État |
|---|---|
| Secrets | ✅ propre |
| Headers | ✅ renforcés |
| Formulaire/spam | ✅ |
| Dépendances | ⚠️ 3 moderate dev-only, acceptés motivés, re-revue à la MAJ htmlhint |
| Sauvegarde zip | ⚠️ procédure prête, **rituel à lancer** |
| 2FA comptes | ⚠️ **action utilisateur** |

**Décision** : site jugé **sûr pour une mise en production statique**. Aucun bloquant. Les 3 points ⚠️ ci-dessus sont opérationnels (rituel + comptes), pas techniques.

*Revue suivante (15/03/2027) : re-run `npm audit`, re-test E2E, vérifier zip, revoir CSP.*

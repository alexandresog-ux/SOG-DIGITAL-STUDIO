# Guide utilisateur / FORMATION — mettre à jour le site sans coder

**Public** : Alexandre (non-développeur) · **Durée de lecture** : ~10 min · **Phase P3.1**
*Formation complète : projets, blog, tarifs, témoignages, chatbot, mesure, checklist.*

---

## 0. Comment ça se met en ligne (rappel)

1. Vous éditez un fichier dans le dossier du projet (Bloc-notes, VS Code…).
2. Vous **sauvegardez**.
3. Vous **poussez sur Git** (`git add -A` puis `git commit -m "maj: …"` puis `git push`) — ou vous déposez le dossier sur [Netlify Drop](https://app.netlify.com/drop) si Git n'est pas branché.
4. Netlify redéploie en ~1 min. Rafraîchissez le site avec **Ctrl+F5**.

> **Astuce** : avant de toucher à un fichier, gardez une copie de sécurité (copier-coller dans un fichier `.bak`).

---

## 1. Ajouter un projet dans la section Projets

1. Ouvrir `sog-digital-studio.html`.
2. Chercher `<!-- PROJETS -->` (ou le nom d'un projet existant).
3. **Copier le bloc entier** d'une carte projet (de `<article class="project-card">` à `</article>`).
4. Coller **avant** le `</div>` qui ferme la grille, puis modifier :
   - Titre, description, tags
   - Lien « Voir le site → » (`href`)
   - Capture : déposer le PNG dans le dossier et adapter `src`
   - Lier une étude de cas si elle existe (`case-study-….md`)
5. Sauvegarder → pousser → vérifier en ligne (lien du projet cliquable).

## 2. Publier un article de blog

1. Copier `blog/index.html` ou un article existant comme modèle.
2. Créer `blog/mon-article.html` :
   - Modifier `<title>`, la meta `description`, le `<h1>`
   - Contenu dans `<article class="post">`
3. Ajouter une carte dans `blog/index.html` (titre, extrait, lien, date).
4. Ajouter le lien aussi dans `blog/index.html` et, si pertinent, dans le footer du site principal.

## 3. Modifier un prix (4 endroits à toucher)

Un prix change **4 fois** — ne jamais n'en changer qu'une :

| # | Où | Que changer |
|---|---|---|
| 1 | `sog-digital-studio.html` → section `id="pricing"` | Montants dans les `.price-card` + `price-guarantee` |
| 2 | `js/site.js` → `botRules` | Les réponses qui citent des montants (tarifs, e-commerce, SEO) |
| 3 | `pack-croissance.html` | Prix du pack + tableau comparatif + liens WhatsApp (`?text=…`) |
| 4 | `PITCH_DECK.md` slide 5 · `CRM_LEADS.csv` · `BUSINESS_MODEL.md` | Grille commerciale cohérente |

Vérifier aussi le blog si un article cite le prix (`blog/prix-site-web-cotonou-2026.html`).

## 4. Ajouter un témoignage (format avant/après chiffré)

Dans `sog-digital-studio.html` → `<!-- TESTIMONIALS -->` → `.testimonials-grid` :

1. Copier un bloc `<div class="testimonial-card reveal">…</div>`.
2. Modifier : citation (verbatim réel), bloc `.testimonial-metrics` (2–3 puces `<span><strong>chiffre</strong> libellé</span>`), avatar (2 lettres), nom, rôle.
3. Règle : **chiffres réels uniquement** (issus du case study ou du ressenti client) — jamais d'invention.
4. Max 6 cartes : au-delà, remplacez la plus faible.

## 5. Répondre à SOG Bot (règles du chatbot)

Dans `js/site.js`, tableau **`botRules`** :

```js
{ k: ['mot1', 'mot2'], a: 'Réponse avec éventuellement <strong>du gras</strong>.' },
```

- `k` = liste de mots-clés déclencheurs (en minuscules) · `a` = réponse (HTML autorisé).
- Ajouter la ligne **au début** du tableau si elle doit primer sur les autres.
- Testez dans le chat après mise en ligne. **Pas de LLM** : voir `AI_DECISION.md`.

## 6. Le formulaire contact & EmailJS

- Les champs partent dans **EmailJS** → e-mail de réception (`alexandresognon69@gmail.com`).
- Template : variables `from_name`, `from_phone`, `from_email`, `project_type`, `message`.
- **Ne jamais supprimer** le champ caché `#form-website` (honeypot anti-spam).
- EmailJS se charge au premier focus sur le champ nom (chargement différé, c'est normal).

## 7. GA4 — voir les leads (5 min/jour)

1. [analytics.google.com](https://analytics.google.com) → SOG Digital Studio.
2. **Comportement → Événements** : les utiles sont :
   - `click_whatsapp` (clics WhatsApp)
   - `form_submit_success` (formulaires reçus)
   - `chat_open` / `chat_message` (usage du bot)
   - `click_project_link` (intérêt portfolio)
   - `view_pack_croissance` / `pack_croissance_cta` (landing pack)
3. Dashboard résumé : voir `LOOKER_SETUP.md`.
4. **Conversion site** = (WA + form) ÷ sessions — c'est le seuil des pubs (`ADS_KIT.md` §0).

## 8. Suivre les leads (CRM)

- 1 ligne par lead dans `CRM_LEADS.csv` (ou Google Sheets importé — `CRM_SETUP.md`).
- Relances J+2/J+5 : scripts dans `RELANCE.md` · Labels WhatsApp alignés.

---

## 9. Checklist avant chaque mise en ligne

- [ ] `npm run lint` passe (0 erreur)
- [ ] `npm test` passe (tests E2E — Chrome installé sur la machine)
- [ ] Formulaire testé (envoi réel + honeypot toujours caché)
- [ ] WhatsApp testé (+229 01 48 41 14 14) avec message pré-rempli
- [ ] Mobile : menu hamburger, CTA, chat ouvrables
- [ ] Prix modifiés : 4 endroits (§3) cohérents
- [ ] Nouveau projet : capture + lien live + (si dispo) case study
- [ ] `git push` vert (CI GitHub Actions) + site à jour (Ctrl+F5)

---

## 10. Que je n'ai pas le droit de casser (règles d'or)

1. **Ne pas retirer** le honeypot `#form-website` ni les balises GA4.
2. **Ne pas supprimer** les règles `botRules` (fallback permanent).
3. **Ne pas toucher** à `netlify.toml` sans relire `DEPLOY.md`.
4. **Ne pas afficher** un prix qui n'existe pas dans la grille.
5. En cas de doute : **copie `.bak` du fichier** avant d'éditer, et une question à l'assistance technique.

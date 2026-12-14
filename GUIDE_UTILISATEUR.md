# Guide utilisateur — mettre à jour le site sans coder

**Public** : Alexandre (non-développeur) · **Phase E5**

---

## 1. Ajouter un projet dans la section Projets

1. Ouvrir `sog-digital-studio.html`.
2. Chercher `<!-- PROJETS -->` ou le commentaire du premier projet.
3. **Copier le bloc entier** d'une carte projet (de `<article class="project-card">` à `</article>`).
4. Coller **avant** `</div>` de la grille, puis modifier :
   - Titre, description, tags
   - Lien « Voir le site → » (`href`)
   - Capture : déposer le PNG dans le dossier et adapter `src`
   - Lier une étude de cas si elle existe (`case-study-….md`)
5. Sauvegarder → pousser sur Git → Netlify redéploie automatiquement.

---

## 2. Publier un article de blog

1. Copier `blog/index.html` ou un article existant comme modèle.
2. Créer `blog/mon-article.html` :
   - Modifier `<title>`, meta description, H1
   - Contenu en `<article class="post">`
3. Ajouter une carte dans `blog/index.html` (titre, extrait, lien, date).
4. (Optionnel) Ajouter un lien dans le footer du site principal.

---

## 3. Modifier les tarifs

1. Dans `sog-digital-studio.html`, section `id="pricing"`.
2. Changer les prix dans les cartes `.price-card`.
3. Mettre à jour aussi `chatbot` : chercher `rules` dans `js/site.js`, réponse contenant les prix.

---

## 4. Répondre à SOG Bot (règles)

Dans `js/site.js`, objet `rules` :

```js
{ kw: ['prix', 'tarif'], reply: '…' }
```

Ajouter une ligne avec les mots-clés voulus. Pas de HTML nécessaire.

---

## 5. Formulaire contact

- Les champs partent dans **EmailJS** → e-mail de réception.
- Vérifier le template EmailJS : variables `from_name`, `from_phone`, `from_email`, `project_type`, `message`.
- **Ne jamais supprimer** le champ caché `#form-website` (anti-spam).

---

## 6. GA4 — voir les leads

1. [analytics.google.com](https://analytics.google.com) → propriété SOG Digital Studio.
2. **Comportement → Événements** : `click_whatsapp`, `form_submit_success`.
3. Dashboard : [DEPLOY.md](DEPLOY.md) §4 Looker Studio.

---

## 7. Checklist avant chaque mise en ligne

- [ ] `npm run lint` passe (ou CI verte)
- [ ] Formulaire testé (envoi + honeypot)
- [ ] WhatsApp testé (+229 01 48 41 14 14)
- [ ] Mobile : menu, CTA, chat
- [ ] Nouveau projet : capture + lien + (si dispo) case study

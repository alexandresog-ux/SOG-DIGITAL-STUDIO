# VERSION ANGLAISE (/en) — plan conditionnel
**Développeur + Copywriter** · **CONDITION** : lancer seulement si trafic Ghana/Nigeria (ou international anglophone) détecté dans GA4 · MAJ : décembre 2026

---

## 1. Le déclencheur (à mesurer dans GA4)

| Signal | Seuil | Où regarder |
|---|---|---|
| Sessions depuis GH / NG (ou « en » comme langue) | **≥ 15 % des sessions sur 30 j** | GA4 → Audience → Géographie / Langue |
| Ou ≥ 50 sessions anglophones/mois | cumul | idem |
| **Et** conversion ≥ 2 % déjà atteinte en FR | requis | `ADS_KIT.md` §0 |

Tant que le seuil n'est pas atteint : **ne pas créer /en** (doublon SEO, maintenance ×2, dilution). Le reste du monde anglophone est couvert par l'anglais des métadonnées et le chat WhatsApp.

## 2. Périmètre si le seuil est atteint (≈ 4 h)

**À traduire** (fichiers) :
1. `en/index.html` — copie de `sog-digital-studio.html` (nav, hero, services, pricing, projets, FAQ, contact).
2. `en/pack.html` — copie de `pack-croissance.html`.
3. Métadonnées : `<html lang="en">`, title/description/OG, JSON-LD `inLanguage: en`.
4. Liens : WA avec message en anglais (`?text=Hello%20Alexandre...`), mentions légales → version courte EN.

**À ne pas traduire** (au début) :
- Blog (SEO français = canal d'acquisition local, garder FR).
- `mentions-legales.html` (juridique FR — ajouter un paragraphe EN réduit si besoin).

**Intégration technique** :
- `hreflang` croisé : `<link rel="alternate" hreflang="fr" href="…">` + `hreflang="en"` (page EN) + `x-default`.
- Bascule FR/EN dans la nav (drapeau ou « FR / EN »).
- Redirection : `/en/` sert `en/index.html` (ajouter au `netlify.toml` si nécessaire).
- Chatbot : règle d'accueil en anglais si `navigator.language` commence par `en`.

## 3. Règles de copy EN
- Adapter (pas traduire littéralement) : prix en FCFA + équivalent € indicatif si utile.
- WhatsApp-first rester (pas d'option « form only »).
- Relances/SLA identiques (< 2 h).

## 4. Coût / maintenance
- Création : ~4 h une fois · Mise à jour : chaque changement de prix/copy doit être rejoué en EN — **ajouter au checklist** (`GUIDE_UTILISATEUR.md` §9) : « si /en existe : sync FR → EN ».

# DÉCISION IA — SOG Bot : LLM ou assistant par règles ?
**AI Engineer + Copywriter** · Date : décembre 2026 · Statut : **CHOIX FAIT — assistant par règles (sans LLM)**

---

## 1. Options évaluées

| Critère | **A — LLM branché** | **B — Assistant par règles** ✅ |
|---|---|---|
| Coût | 0,001–0,01 $/msg (API) + gestion clé | **0** |
| Sécurité | ⚠️ Site **statique** : clé côté client = vol de quota quasi certain. Exige un proxy serveur (Netlify Functions) + rate limit | ✅ Aucune clé, aucune fuite possible |
| Qualité | Langage naturel, questions ouvertes | ✅ 25+ règles couvrant tarifs, services, paiement, contact, process — les questions réelles des leads |
| Fiabilité | Hallucinations de prix/périmètre (risque commercial direct) | ✅ Réponses exactes, prix toujours justes |
| Latence | 0,5–2 s + dépendance réseau externe | ✅ < 10 ms, hors ligne fonctionnel |
| Conformité | Mentions légales + RGPD à revoir si conversation stockée | ✅ Tout reste dans le navigateur (déjà déclaré) |
| Maintenance | Prompt engineering, évaluation, upgrades | ✅ Ajouter une ligne dans `botRules` (`js/site.js`) |

**Décision : option B.** Le bot a un rôle de **qualification et de pré-cadrage** — pas de vente autonome. L'humain (WhatsApp, SLA < 2 h) closera toujours. Un LLM n'apporterait pas de valeur justifiée au volume actuel, mais exposerait une clé et pourrait mal citer un prix.

## 2. Implémentation retenue
- Copy recentré : le widget présente un **assistant** (pas « IA » dans l'aria-label) ; les réponses restent exactes.
- Base de règles unique : `js/site.js` → `botRules` (étendre = 1 ligne, testée par E2E).
- Le **service vendu** « Automatisation IA / WhatsApp » reste inchangé : chez le client, le bot tourne avec LLM côté serveur (cf. `blog/automatisation-whatsapp-entreprise.html`).
- Mentions légales : chatbot = messages dans le navigateur uniquement.

## 3. Conditions de réévaluation (passer en A)
Brancher un LLM **uniquement si** :
1. **≥ 30 conversations/jour** sur le site (volume qui justifie l'outillage), **et**
2. un **1er client IA signé** (le dev coûte alors en coût de projet), **et**
3. mise en place obligatoire : **Netlify Function proxy** (clé jamais côté client) + rate limit 20 msg/min/IP + garde-fou de prix (règles dures sur les chiffres, refus de citer un tarif hors `botRules`) + 10 questions de test (`AI_EVAL.md`) passées à chaque changement de modèle.

**Architecture cible si B → A** :
```
Navigateur → /api/chat (Netlify Function, clé en env var serveur)
           → prompt système (rôle, prix figés, refus hors périmètre)
           → Gemini/OpenAI → réponse + fallback `botRules` si timeout/erreur
```

## 4. En résumé
> On ne met pas un LLM pour répondre « les vitrines démarrent à 250k ». On le mettra quand le volume et un client le paieront — avec un proxy, jamais une clé dans le navigateur.

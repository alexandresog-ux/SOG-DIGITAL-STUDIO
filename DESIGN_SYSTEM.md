# Design System — SOG Digital Studio

**Phase D5** · Source de vérité visuelle (extraite de `sog-digital-studio.html`)

---

## 1. Tokens couleurs

### Thème sombre (défaut)

| Token | Valeur | Usage |
|-------|--------|-------|
| `--ink` | `#050508` | Fond de page |
| `--ink-soft` | `#0e0e14` | Fond sections alternées, footer, chat |
| `--ink-mid` | `#1a1a24` | Cartes, surfaces élevées |
| `--white` | `#ffffff` | Texte principal |
| `--white-80` | `rgba(255,255,255,0.80)` | Texte secondaire |
| `--white-40` | `rgba(255,255,255,0.40)` | Texte teraire |
| `--white-12` | `rgba(255,255,255,0.12)` | Séparations douces |
| `--white-06` | `rgba(255,255,255,0.06)` | Fonds d’inputs, chips |
| `--blue` | `#3b82f6` | Accent principal, CTA |
| `--blue-bright` | `#60a5fa` | Hover, highlights |
| `--blue-glow` | `rgba(59,130,246,0.25)` | Ombres lumineuses |
| `--blue-dim` | `rgba(59,130,246,0.08)` | Fonds d’icônes, badges |
| `--neon` | `#00d4ff` | Accent secondaire, gradients |
| `--gold` | `#f0c040` | Étoiles avis |
| `--gray` | `#6b7280` | Texte muet |
| `--gray-light` | `#9ca3af` | Labels, descriptions |
| `--border` | `rgba(255,255,255,0.08)` | Bordures |
| `--border-hover` | `rgba(59,130,246,0.35)` | Bordures hover |

### Thème clair (`.light-theme` sur `<html>`)

| Token | Valeur |
|-------|--------|
| `--ink` | `#f8f9fc` |
| `--ink-soft` | `#eef0f5` |
| `--ink-mid` | `#e2e5ed` |
| `--white` | `#1a1a2e` |
| `--white-80` | `rgba(26,26,46,0.85)` |
| `--gray-light` | `#374151` |
| `--border` | `rgba(0,0,0,0.10)` |

### Couleurs hors tokens

| Usage | Valeur |
|-------|--------|
| WhatsApp | `#25d366` |
| Succès | `#22c55e` |
| Erreur | `#ef4444` |

---

## 2. Typographie

| Rôle | Police | Fallback | Poids |
|------|--------|----------|-------|
| Display (titres) | **Syne** | sans-serif | 700–800 |
| Body | **DM Sans** | sans-serif | 300–500 |

Google Fonts :
```
https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap
```

### Échelle

| Classe / rôle | Taille | Line-height |
|---------------|--------|-------------|
| Hero title | `clamp(2.2rem, 5.5vw, 4.2rem)` | 1.1 |
| Section title | `clamp(1.8rem, 4vw, 3rem)` | 1.15 |
| CTA band | `clamp(1.8rem, 4.5vw, 3.5rem)` | 1.1 |
| Card title | 1.05–1.25 rem | 1.3 |
| Body | 0.88–1.05 rem | 1.6–1.75 |
| Label / eyebrow | 0.72 rem, uppercase, ls 0.12em | 1 |
| Micro | 0.65–0.75 rem | 1.4 |

---

## 3. Espacement & rayons

| Token | Valeur | Usage |
|-------|--------|-------|
| `--radius-sm` | 8 px | Inputs, petits éléments |
| `--radius` | 16 px | Cartes standard, chips container |
| `--radius-lg` | 24 px | Cartes services, projets, pricing |
| `--radius-xl` | 36 px | Hero card, boxes CTA, contact |
| Pill | `99px` | Boutons, badges, chips |

**Padding sections** : `100px 0` (desktop) · `80px 0` (compactes)
**Container** : `max-width: 1160px`, `padding: 0 5%` (4 % mobile)
**Grid gaps** : 20 px (cards), 60–80 px (grilles 2 colonnes)

---

## 4. Composants

### Boutons

| Variante | Fond | Texte | Ombre |
|----------|------|-------|-------|
| `.btn-primary` / `.nav-cta` | `--blue` | blanc | `0 0 40px --blue-glow` |
| `.btn-secondary` | transparent + border | `--white-80` | — |
| `.btn-wa` | `#25d366` | blanc | glow vert |
| `.price-cta.primary` | `--blue` | blanc | glow |
| `.price-cta.ghost` | transparent + border | `--white-80` | — |

Hover : `translateY(-2px)` + ombre renforcée. Radius pill.

### Cartes

- Fond : `linear-gradient(145deg, var(--ink-mid), var(--ink-soft))`
- Bordure : `1px solid var(--border)`
- Hover : `border-color: --border-hover`, `translateY(-5px à -6px)`, ombre portée
- Padding : 24–32 px

### Badges & chips

- Hero badge : fond `--blue-dim`, bordure bleue 25 %, uppercase 0.75 rem
- Chip : fond `--white-06`, pill, hover → `--blue-dim`
- Result pill : fond `--blue-dim`, texte `--blue-bright`

### Icônes service

- 52×52, radius `--radius`, fond `--blue-dim`
- Hover : fond plein `--blue` + glow

---

## 5. Patterns de marque

### Gradient signature
```css
background: linear-gradient(135deg, var(--blue-bright), var(--neon));
/* text-clip pour les titres accentués */
```

### Logo mark
- Carré arrondi 30×30, gradient `blue → neon`, lettre **S** en `--ink`
- Favicon SVG : monogramme **SOG** même gradient, radius 22

### Avatar / initial
- Cercle gradient `blue → neon`, initiales en display 800, couleur `--ink`

---

## 6. Mouvement

| Usage | Courbe | Durée |
|-------|--------|-------|
| Entrées reveal | `cubic-bezier(0.22, 1, 0.36, 1)` | 0.8 s |
| Hovers cards | ease | 0.25–0.35 s |
| Marquee | linear infini | 22 s |
| Float badges | ease-in-out infini | 4 s |
| Pulse badge dot | ease-in-out infini | 2 s |

**Accessibilité** : `prefers-reduced-motion: reduce` neutralise toutes les animations.

---

## 7. Accessibilité

- Focus visible : `outline: 2px solid --blue` (neon sur boutons CTA)
- Contraste texte principal ≥ 7:1 sur `--ink`
- Cibles tactiles ≥ 44 px (boutons mobile)
- ARIA : nav, menu mobile, chat dialog, boutons FAQ (`aria-expanded`)
- Formulaire : labels associés, honeypot anti-spam

---

## 8. Breakpoints

| Breakpoint | Ajustements clés |
|------------|------------------|
| ≤ 900 px | Menu → hamburger, grilles 1 colonne, hero stack, pricing 1 col |
| ≤ 600 px | Padding réduit, boutons full-width, chat compact, stats 2 col |

---

## 9. Règles de contribution

1. Toujours passer par les tokens CSS — jamais de hexadécimal en dur dans le code (sauf WhatsApp/succès/erreur)
2. Un nouveau composant = documenté ici avant d’être copié ailleurs
3. Tester light + dark + mobile avant de valider
4. Titres display = Syne 800 ; jamais d’emoji dans les titres de section
5. Un seul CTA principal visible par zone (hero, pricing, CTA band)

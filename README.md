# Seydou Diakite — The Digital Architect

Portfolio immersif pour **Seydou Diakite**, Full-Stack Developer. L'expérience
s'appuie sur une traversée 3D synchronisée au scroll, six scènes narratives et
une interface éditoriale qui reste lisible et entièrement accessible sans WebGL.

> Concept : **THE DIGITAL ARCHITECT** — un espace architectural numérique où le
> génie logiciel, la créativité et l'architecture se rencontrent.

Tous les visuels 3D sont **procéduraux** : aucune texture, aucun modèle, aucun
son provenant du site de référence ou d'une bibliothèque externe. L'inspiration
se limite aux principes d'interaction (scroll, caméra, transitions).

---

## Démarrage local

Prérequis : **Node.js 18+** (20 recommandé) et npm.

```bash
cd portfolio
npm install
npm run dev
```

→ http://127.0.0.1:5173

Autres commandes :

| Commande | Rôle |
| --- | --- |
| `npm run typecheck` | Vérification TypeScript stricte |
| `npm run build` | Typecheck + build de production dans `dist/` |
| `npm run preview` | Sert le build sur http://127.0.0.1:4174 |

Le site est un site statique : `dist/` peut être déployé sur Vercel, Netlify,
Cloudflare Pages, GitHub Pages ou n'importe quel serveur HTTP.

---

## Parcours narratif

| Scène | Section | Contenu 3D |
| --- | --- | --- |
| 00 | `hero` | Arche monumentale, anneaux, éclats en lévitation |
| 01 | `about` | Noyau wireframe, orbites, satellites |
| 02 | `work` | Six monolithes-projets sur une plateforme, textures générées |
| 03 | `stack` | Constellation de clusters techniques reliés |
| 04 | `experience` | Cinq pylônes, le plus haut pour le poste actuel |
| 05 | `contact` | Portail final, anneaux et membrane |

La caméra suit deux courbes Catmull-Rom (position + point visé). Elle marque un
temps d'arrêt sur chaque section puis effectue un vol sur les derniers 80 % de
viewport avant la section suivante. Le scroll natif est conservé ; un lissage
`requestAnimationFrame` alimente le moteur sans re-render React par frame.

---

## Architecture

```
portfolio/
├─ index.html                  SEO, Open Graph, JSON-LD, favicon, noscript
├─ public/                     favicon, manifest, robots, sitemap, og.png, cv/
├─ scripts/make-og.ps1         génération de l'image Open Graph (Windows)
├─ scripts/set-site-url.mjs    injection du domaine réel après le build
├─ .github/workflows/deploy.yml  déploiement GitHub Pages
├─ src/
│  ├─ config/
│  │  ├─ portfolio.config.ts   identité, textes, sections, stations caméra
│  │  └─ projects.config.ts    les 6 projets (source unique)
│  ├─ data/                    expérience, formation, compétences
│  ├─ types/                   modèles TypeScript
│  ├─ state/uiStore.ts         store externe minimal (useSyncExternalStore)
│  ├─ services/audio.ts        drone WebAudio synthétisé, opt-in
│  ├─ three/
│  │  ├─ engine/               SceneLayer (lazy + fallbacks), Experience
│  │  ├─ controllers/          CameraRig, scroll (stations, progression)
│  │  ├─ objects/              héros, galerie, constellation, pylônes, portail
│  │  └─ materials/            matériaux partagés, textures canvas, motifs
│  ├─ components/
│  │  ├─ layout/               Navbar, Footer, SectionRail, IntroOverlay
│  │  ├─ sections/             Hero, About, Work, Stack, Experience, Contact
│  │  └─ ui/                   ProjectCard/Dialog, Reveal, MotifArt, etc.
│  ├─ visuals/motifs.ts        illustrations blueprint originales
│  ├─ hooks/                   media queries, reduced motion
│  ├─ utils/webgl.ts           détection WebGL sans contexte résiduel
│  ├─ utils/assets.ts           résolution des fichiers publics (base Vite)
│  └─ styles/index.css         tokens, scrims, grain, animations
└─ dist/                       build de production
```

Le moteur 3D ne connaît pas le contenu : il consomme `projects`, `experience` et
`skillCategories`. Ajouter un projet n'exige aucune modification de la scène.

---

## Personnalisation

### Ajouter / modifier un projet

Éditer `src/config/projects.config.ts` :

```ts
{
  id: 'nouveau-projet',
  index: '07',
  title: 'NOUVEAU PROJET',
  category: 'Catégorie / Domaine',
  summary: 'Une phrase de synthèse.',
  description: 'Description détaillée.',
  technologies: ['React', 'NestJS'],
  motif: 'network',        // ledger | map | clock | building | shop | network
  accent: '#00D4FF',
  link: null,              // laisser null faute d'URL publique
}
```

La galerie 3D recalcule automatiquement l'arc, l'espacement, les hauteurs, la
texture du panneau, la carte DOM et la fiche détaillée. Pour une nouvelle
famille visuelle, ajouter une entrée dans `src/visuals/motifs.ts` et le type
`MotifKey`.

### Identité, textes, caméra

Tout est centralisé dans `src/config/portfolio.config.ts` : nom, e-mail,
téléphone, baseline, paragraphes, approche, philosophie, navigation, liens
sociaux, stations caméra et volume audio.

Les stations doivent rester dans l'ordre de `sectionOrder`
(`hero → about → work → stack → experience → contact`). La hauteur des sections
est mesurée au chargement et au resize : modifier le contenu ne casse pas le
synchronisme, mais déplacer une section impose de garder ce même ordre.

### CV / résumé

Le CV est un PDF servi depuis `public/cv/seydou-diakite-cv.pdf` et proposé à
quatre endroits : hero (action tertiaire), section About, section Contact et
pied de page. Le lien utilise l'attribut `download` et un nom de fichier propre
(`Seydou-Diakite-CV.pdf`), sans passer par un service tiers.

- Remplacer le PDF : écraser `public/cv/seydou-diakite-cv.pdf` (garder le même
  nom), puis rebuild.
- Changer le libellé, le nom téléchargé ou le chemin : bloc `cv` dans
  `src/config/portfolio.config.ts`.
- Le chemin est résolu via `publicUrl()` (`src/utils/assets.ts`), donc il
  fonctionne aussi sous un sous-dossier GitHub Pages.

### Liens sociaux et domaine

- GitHub / LinkedIn : `href: ''` dans `portfolio.config.ts` → l'interface affiche
  « pending » sans inventer d'URL. Renseigner les URLs réelles pour les activer.
- Domaine : remplacer `https://your-domain.example/` dans
  `index.html` (canonical, OG, Twitter, JSON-LD), `src/config/portfolio.config.ts`
  (`seo.siteUrl`), `public/robots.txt` et `public/sitemap.xml`. **Alternative
  automatisée** : lancer le build avec `SITE_URL` ; `scripts/set-site-url.mjs`
  (branché en `postbuild`) réécrit ces quatre fichiers dans `dist/` sans toucher
  aux sources. C'est ce que fait le workflow GitHub Pages.
- Image Open Graph : `public/og.png` (1200×630). Régénérable sous Windows avec
  `powershell -File scripts/make-og.ps1` (source : `public/og.svg`).

### Projets sans URL publique

Aucune URL, métrique, certification ou résultat de production n'a été inventé.
Les six projets professionnels n'ont pas de lien public : la fiche détaillée
(galerie 3D + dialogue accessible) tient lieu de page projet.

Deux projets (BASE-OISE, GTP) n'avaient pas de pile technique documentée :
l'interface affiche « Stack — not listed » plutôt que d'inventer des
technologies. Renseigner `technologies` dans `projects.config.ts` suffit à les
afficher partout (carte, fiche, texture du monolithe).

---

## Interactions

- **Scroll** : navigation native, caméra synchronisée, barre de progression.
- **Souris** : parallaxe légère de la caméra ; survol des monolithes (soulèvement,
  halo, curseur) ; clic sur un monolithe ou une carte pour ouvrir la fiche.
- **Clavier** : navigation complète, skip link, `Échap` pour fermer, `←` / `→`
  pour parcourir les projets, piège de focus et restauration du focus.
- **Mobile** : 3D simplifiée (géométrie et particules réduites, DPR plafonné),
  `touch-action: pan-y` pour conserver le scroll, cartes DOM équivalentes.
- **Audio** : silencieux par défaut. Le toggle démarre un drone WebAudio
  synthétisé uniquement après geste utilisateur.
- **Reduced motion** : overlay d'intro supprimé, reveals instantanés, scroll
  sans animation **et** scène 3D remplacée par le décor CSS statique.
- **Sans WebGL** : même décor CSS, contenu et interactions DOM intacts.

---

## Performance

- Scène 3D chargée **à la demande** (`React.lazy` + `requestIdleCallback`), dans
  un chunk séparé ; le contenu éditorial s'affiche d'abord.
- Géométries et textures **procédurales** : aucun téléchargement d'asset 3D.
- Matériaux partagés, textures projet 640×920 générées une fois (puis régénérées
  quand les webfonts sont prêtes), libération différée compatible StrictMode.
- DPR responsive (`[1, 2]` desktop, `[1, 1.5]` mobile/réduit), fog et nombre de
  particules adaptés.
- Aucun re-render React par frame : le scroll et la caméra lisent un snapshot
  mutable ; le store UI ne notifie que sur changement réel.
- Détection WebGL propre (contexte perdu immédiatement) et fallback CSS.
- Fonts limitées aux sous-ensembles latins ; icônes et motifs en SVG inline.

Taille du build : ~61 kB (app) + ~71 kB (GSAP) + ~27 kB (scène) + ~959 kB
(three/drei, 265 kB gzip), chargé après le premier rendu. Le chunk three est
volontairement isolé pour rester cacheable.

---

## Accessibilité et SEO

- HTML sémantique (`header`, `nav`, `main`, `section`, `footer`, `ol`, `dl`),
  titres hiérarchisés, skip link, focus visible.
- Canvas 3D `aria-hidden` : toute l'information existe dans le DOM (cartes,
  listes, timeline, formulaire). Aucune interaction vitale n'est réservée à la 3D.
- Dialogue projet : `role="dialog"`, `aria-modal`, titre/description liés, focus
  initial, piège de focus, `Échap`, flèches, verrou de scroll et restauration.
- Contrastes sur fond `#080B12`, labels monospace lisibles, zones tactiles 36 px+.
- `prefers-reduced-motion` et fallback sans WebGL.
- Title/description demandés, canonical, OG/Twitter, JSON-LD `Person`, favicon
  SVG, manifest, `robots.txt`, `sitemap.xml`.
- Formulaire de contact : `mailto:` uniquement, aucune donnée stockée ni envoyée
  à un serveur ; l'e-mail et le téléphone restent cliquables directement.

---

## Vérifications effectuées

Build de production validé (`tsc --noEmit` + `vite build`). Campagne Chrome
headless avec GPU réel (ANGLE / D3D11, Intel UHD 620) :

- 1440×900 : hero, about, work, stack, experience, contact ; ouverture d'un
  projet par survol + clic sur un monolithe 3D ; captures dans `_pf-shots/`.
- Dialogue : ouverture carte DOM, `←`/`→`, piège de focus, `Échap`, focus rendu
  à la carte, scroll verrouillé puis restauré.
- Audio : silencieux (`aria-pressed="false"`), activation/désactivation OK.
- Mobile 390×844 : aucun débordement horizontal, menu plein écran, navigation,
  dialogue contenu et défilable, scroll tactile sur la couche 3D (545 px).
- `prefers-reduced-motion` : décor statique, aucune toile WebGL, intro absente.
- WebGL désactivé : fallback CSS, contenu et titre intacts.
- CV : quatre liens `download`, PDF servi en `200 application/pdf` (418 648 octets),
  clic sur le lien → téléchargement initié sans quitter la page.
- Sous-chemin GitHub Pages (`/seydou-diakite-portfolio/`) : build dédié, tous les
  assets en 200 (favicon, manifest, OG, sitemap, robots, CV), aucune erreur console.
- Console : 0 erreur, 0 requête échouée, 0 réponse HTTP ≥ 400.

Rapport complet : `_pf-report.json` et `_pf-pages-report.json` (racine du
workspace). Scripts de vérification : `_verify-portfolio.mjs`,
`_verify-pages.mjs`.

---

## Déploiement

### GitHub Pages (recommandé)

Le dépôt contient `.github/workflows/deploy.yml`. Il construit le site sur chaque
push vers `main` et le publie via GitHub Actions.

1. Créer le dépôt distant et pousser `main` :

   ```powershell
   gh auth login
   gh repo create seydou-diakite-portfolio --private --source . --push
   ```

2. Dans **Settings → Pages**, choisir **Source : GitHub Actions** (une seule
   fois). Le workflow apparaît ensuite dans l'onglet **Actions**.
3. Attendre la fin du job. L'URL est
   `https://<compte>.github.io/seydou-diakite-portfolio/` pour un dépôt de
   projet, ou `https://<compte>.github.io/` si le dépôt s'appelle
   `<compte>.github.io`.

Le workflow calcule tout seul :

- `VITE_BASE` (`/<dépôt>/` ou `/` pour un dépôt utilisateur) ;
- `SITE_URL`, réinjecté dans `index.html`, `sitemap.xml` et `robots.txt` par
  `scripts/set-site-url.mjs`.

Nom de domaine personnalisé : ajouter un fichier `public/CNAME` contenant le
domaine, puis définir `SITE_URL` à la main dans le workflow (ou remplacer les
placeholders dans les sources). Ensuite, Settings → Pages → Custom domain.

Simuler le build Pages en local :

```powershell
$env:VITE_BASE='/seydou-diakite-portfolio/'
$env:SITE_URL='https://<compte>.github.io/seydou-diakite-portfolio/'
npm run build
$env:VITE_BASE='/seydou-diakite-portfolio/'; npm run preview
# → http://127.0.0.1:4174/seydou-diakite-portfolio/
```

Puis relancer `npm run build` sans variables pour un build à la racine.

### Hébergement statique classique

1. `npm ci && npm run build`
2. Publier `dist/` en statique (une seule page, pas de fallback SPA nécessaire).
3. Vérifier `/og.png`, `/sitemap.xml`, `/robots.txt` et `/cv/seydou-diakite-cv.pdf`.
4. Sous-dossier : définir `VITE_BASE` au build (le reste suit automatiquement).

Aucun backend, aucune base de données, aucune variable d'environnement requise
pour le runtime.

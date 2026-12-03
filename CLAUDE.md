# Landing de Farid

Page perso style Apple, publiée sur GitHub sous `Farid841/farid-portfolio`, à déployer sur Vercel.

## Stack

Next.js 16 App Router, Tailwind v4, `output: "export"` (site statique dans `out/`).

## Où changer quoi

- Tout le contenu est dans `src/content.ts` : liens, expérience, outils, projet mis en avant, méthode.
- La photo : déposer `public/avatar.jpg` et mettre `avatar: "/avatar.jpg"`. Sans photo, un carré « FM » s'affiche.
- La capture du projet : `public/opsboard.png`, copiée depuis `opsboard/docs/dashboard.png`.

## Choix de design à garder

- Fond `#f5f5f7`, tuiles blanches squircle en grille bento, bouton pilule noir, pastille verte de disponibilité.
- Un seul effet animé : le pipeline Code → Users qui s'allume au scroll (`animation-timeline: view()`), chevrons en `clip-path: shape()` avec repli `polygon()`.
- Infobulles des outils avec `popover` et anchor positioning.
- Pas d'e-mail public, le contact passe par Freelancer.

## Vérifier

```bash
npm run build
```

Pistes : ajouter Cadran comme deuxième projet mis en avant, avec sa capture `cadran/docs/planning.png`.

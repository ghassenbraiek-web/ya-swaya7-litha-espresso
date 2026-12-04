<div align="center">

# ☕ litha-espresso-pour

### Le Musée du Café — salle « Patience »

*Une exposition interactive en 4 époques, qui se visite… pendant que votre page charge.*

**Nuit de l'Info 2026 · 20ᵉ édition** — Défi **« Litha Coffee Loading »** proposé par **Litha Espresso Chartres**

`npm install litha-espresso-pour`

[Démo en ligne](https://VOTRE-COMPTE.github.io/litha-espresso-pour/) · [Installation](#-salle-3--le-vestiaire-installation) · [Mode d'emploi](#-salle-4--mode-demploi) · [Catalogue de l'API](#-salle-5--le-catalogue-api--options)

</div>

---

## 🎟️ Le mot du guide

Il était 16h39 ce jeudi 3 décembre. Quelqu'un a tapé n'importe quoi dans le prompt d'une IA un peu louche, et l'équipe s'est retrouvée **vingt ans dans le futur**, en 2046.

Là-bas, on a visité un musée immense, consacré aux réussites de l'Humanité. Et dans une petite salle tout au fond, entre une vitrine de batteries au sel et une imprimante à organes, il y avait **une machine à café**. Pas une seule, en fait : une rangée de machines, de la plus ancienne à la plus récente, et devant elles un écriteau :

> *« L'Humanité a passé un temps considérable à attendre que les choses chargent.
> Elle a fini par comprendre qu'il valait mieux attendre avec un café. »*

Puis le voyage s'est arrêté net. Retour en 2026, quelques minutes avant le lancement de la nuit. Nos souvenirs du futur commençaient déjà à s'effacer… alors on a fait la seule chose raisonnable : **reconstruire cette salle en code, avant de l'oublier**.

Voici donc **litha-espresso-pour** : un écran de chargement qui, au lieu de faire tourner une roue sans fin, **vous fait visiter l'histoire du café**. Plus la page charge, plus la machine traverse les époques, et plus votre verre se remplit. Quand tout est prêt, le café aussi.

---

## 🗺️ Plan du musée

| Salle | Ce que vous y trouverez |
|---|---|
| 🏛️ [Salle 1 — L'œuvre](#️-salle-1--loeuvre) | Ce que fait le composant, en deux phrases |
| 🕰️ [Salle 2 — La galerie des machines](#️-salle-2--la-galerie-des-machines) | Les 4 époques exposées, avec leur cartel |
| 🧥 [Salle 3 — Le vestiaire](#-salle-3--le-vestiaire-installation) | Installation |
| 📖 [Salle 4 — Mode d'emploi](#-salle-4--mode-demploi) | Les 3 façons de s'en servir |
| 📚 [Salle 5 — Le catalogue](#-salle-5--le-catalogue-api--options) | API et options, au complet |
| 🧩 [Salle 6 — Les ateliers](#-salle-6--les-ateliers-react-vue-angular) | React, Vue, Angular |
| ♿ [Salle 7 — Un musée ouvert à toutes et tous](#-salle-7--un-musée-ouvert-à-toutes-et-tous) | Accessibilité |
| 🔧 [Les coulisses](#-les-coulisses) | Développement, tests, publication |

---

## 🏛️ Salle 1 — L'œuvre

**litha-espresso-pour** est un *loader* : une fenêtre modale qui s'affiche pendant qu'une application charge. On y voit une machine à café aux couleurs de Litha Espresso remplir progressivement un verre.

- ⏳ Vous ne savez pas combien de temps ça va durer ? Le café coule doucement, sans jamais déborder.
- 📊 Vous connaissez la vraie progression (upload, téléchargement, étapes) ? Le verre se remplit **exactement** au rythme de votre chargement, de 0 à 100 %.
- ✅ C'est fini ? Le verre se termine, la vapeur monte, *« Votre café est prêt ! »*, et la fenêtre s'efface.

Le tout en **JavaScript pur**, sans aucune dépendance, pour environ **9 kB** compressés. Ça s'installe dans n'importe quel site, avec ou sans framework.

---

## 🕰️ Salle 2 — La galerie des machines

C'est la pièce maîtresse de l'exposition. Pendant le chargement, la machine **évolue sous vos yeux**, en fondu enchaîné, d'une époque à la suivante. Une petite étiquette sous la machine indique à quelle vitrine vous êtes arrivés.

> 🏷️ **Vitrine I — 1905 · La chaudière à vapeur**
> *Cuivre, laiton, manomètre.*
> Les toutes premières machines à expresso commerciales apparaissent en Italie au début du XXᵉ siècle : de grandes chaudières en cuivre qui poussent l'eau à travers le café grâce à la vapeur. Dans notre version, l'aiguille du manomètre **suit la progression de votre chargement**.
> *Visible de 0 à ~15 %.*

> 🏷️ **Vitrine II — 1961 · La révolution de la pompe**
> *Crème, chrome, rouge.*
> Au début des années 60, la pompe électrique remplace la force des bras et de la vapeur. La pression devient stable, le geste se simplifie, et l'expresso tel qu'on le connaît s'installe dans tous les bars. Esthétique de l'époque oblige : des courbes, du chrome, et beaucoup d'optimisme.
> *Autour de 33 %.*

> 🏷️ **Vitrine III — 2003 · L'expresso à la maison**
> *Plastique argenté, écran LCD bleu, trois boutons ronds.*
> Le café quitte le comptoir pour s'installer dans la cuisine. Les machines deviennent compactes, affichent des menus, et on découvre le bonheur de choisir la longueur de son café… sur un petit écran rétroéclairé.
> *Autour de 67 %.*

> 🏷️ **Vitrine IV — Aujourd'hui · Litha Espresso**
> *Vert Litha, orange, noir profond.*
> La machine qui sert votre café quand le chargement est terminé. Un café éco-torréfié en France, des emballages biosourcés, des grains qui traversent l'océan en voilier-cargo, et une entreprise locale pour l'entretenir.
> *À 100 %, avec la vapeur.*

> 🏷️ **Vitrine V — 2046 · *(réservée)***
> Elle était là, on en est sûrs. Mais nos souvenirs du futur se sont effacés avant qu'on ait pu la dessiner. On se souvient seulement que le café y était toujours servi chaud, et qu'on attendait toujours que les pages chargent.
> *Vitrine en cours de restauration. Contributions bienvenues.*

**Trois boissons au menu** : `espresso` (petit verre, belle crème), `lungo` (café long, grand verre), `cappuccino` (avec sa couche de mousse de lait).

Vous préférez une salle unique ? `evolution: false` n'expose que la machine Litha d'aujourd'hui.

---

## 🧥 Salle 3 — Le vestiaire (installation)

Laissez vos affaires ici, ça prend dix secondes :

```bash
npm install litha-espresso-pour
```

Pas de bundler ? Une simple balise `<script>` suffit :

```html
<script src="https://unpkg.com/litha-espresso-pour"></script>
<script>
  const loader = new LithaEspressoPour.CoffeeLoader();
</script>
```

---

## 📖 Salle 4 — Mode d'emploi

```js
import { CoffeeLoader } from 'litha-espresso-pour';

const loader = new CoffeeLoader({ drink: 'cappuccino' });
```

### 1. « Je ne sais pas combien de temps ça va prendre »

```js
loader.show();
await chargerMesDonnees();
await loader.complete(); // le verre se termine, la vapeur monte, la fenêtre se ferme
```

Le café coule, la machine avance dans le temps, mais le verre s'arrête un peu avant le bord. On ne sert pas un café qui n'est pas prêt.

### 2. « Je connais la vraie progression »

```js
loader.show({ progress: 0 });
xhr.upload.onprogress = (e) => loader.setProgress((e.loaded / e.total) * 100);
xhr.onload = () => loader.complete();
```

### 3. « Je veux juste que ça marche, en une ligne »

```js
// Une promesse : mode indéterminé
const data = await CoffeeLoader.wrap(fetch('/api').then((r) => r.json()));

// Plusieurs promesses : la progression suit le nombre de tâches terminées
const [users, posts] = await CoffeeLoader.wrap([fetchUsers(), fetchPosts()]);

// Une fonction : c'est vous qui tenez la cafetière
await CoffeeLoader.wrap(async (loader) => {
  for (let i = 0; i < etapes.length; i++) {
    await etapes[i]();
    loader.setProgress(((i + 1) / etapes.length) * 100);
  }
});
```

Si quelque chose échoue, `wrap()` range la machine proprement et vous renvoie l'erreur. Pas de café renversé.

---

## 📚 Salle 5 — Le catalogue (API & options)

### Méthodes

| Méthode | Ce qu'elle fait |
|---|---|
| `new CoffeeLoader(options?)` | Prépare la machine (rien n'est ajouté à la page avant le premier `show()`) |
| `show({ progress?, drink? })` | Ouvre la fenêtre. Avec `progress`, on passe en progression réelle |
| `setProgress(0-100 \| null)` | Met à jour la progression ; `null` repasse en mode « durée inconnue » |
| `complete()` → `Promise` | Le café est prêt ! Résolue quand la fenêtre est fermée |
| `hide()` → `Promise` | Ferme tout de suite |
| `setMessage(texte)` | Affiche votre propre message |
| `setDrink('espresso' \| 'lungo' \| 'cappuccino')` | Change de boisson en cours de route |
| `setOptions(partiel)` | Change les options à chaud (couleurs, thème, textes…) |
| `setSound(bool)` | Active ou coupe le son |
| `on(événement, fn)` → `désabonner` | Événements : `show`, `progress`, `complete`, `hide` |
| `destroy()` | Range tout : page, minuteurs, audio |
| `CoffeeLoader.wrap(tâche, options?)` | Voir la salle 4 |

Propriétés en lecture : `state`, `isVisible`, `progress`, `soundEnabled`.

### Options

| Option | Par défaut | À quoi ça sert |
|---|---|---|
| `drink` | `'espresso'` | `'espresso'`, `'lungo'`, `'cappuccino'` |
| `evolution` | `true` | La machine traverse les époques (1905 → aujourd'hui) ; `false` = machine Litha uniquement |
| `locale` | `'fr'` | `'fr'` ou `'en'` |
| `title`, `readyTitle`, `readyMessage`, `closeLabel`, `label` | selon la langue | Tous les textes de la fenêtre (`label` = nom lu par les lecteurs d'écran) |
| `messages` | `true` | `true` = messages humoristiques, `false` = aucun, ou votre propre liste |
| `messageInterval` | `2800` | Temps (ms) entre deux messages |
| `showPercent` | `true` | Affiche « 42 % » |
| `autoClose` | `true` | Ferme tout seul après `complete()` ; sinon un bouton « Déguster » |
| `closeDelay` | `1400` | Le temps (ms) d'admirer le café prêt |
| `dismissible` | `false` | Échap ou clic à côté ferment la fenêtre pendant le chargement |
| `sound` | `false` | Son du café qui coule + petit « ding » à la fin |
| `soundToggle` | `false` | Ajoute un bouton 🔇/🔊 dans la fenêtre |
| `theme` | `'auto'` | `'auto'` (suit le système), `'light'`, `'dark'` |
| `colors` | Litha | `{ primary, accent, machine, background, text, overlay }` |
| `reducedMotion` | `'auto'` | `'auto'` (suit `prefers-reduced-motion`), `'always'`, `'never'` |
| `container` | `document.body` | Où placer la fenêtre |
| `zIndex` | `9999` | |
| `inertBackground` | `true` | Rend le reste de la page inactif pendant le chargement |
| `lockScroll` | `true` | Bloque le défilement de la page |
| `nonce` | `null` | Pour les sites avec une politique CSP stricte |

### Repeindre les murs du musée

Toutes les couleurs sont des variables CSS :

```css
.lep-overlay {
  --lep-primary: #165C2E;  /* vert Litha */
  --lep-accent:  #EC971F;  /* orange Litha */
  --lep-machine: #0b1414;
  --lep-bg: #fff;
  --lep-text: #1d2424;
}
```

### Les messages de la salle d'attente

Pendant que le café coule, on vous fait un peu la conversation :

> *Torréfaction des octets au feu de bois…*
> *Pression optimale : 9 bars, 0 bug.*
> *npm install crema…*
> *Café ou thé ? Trop tard, c'est du café.*

Vous pouvez les remplacer par les vôtres avec `messages: ['…', '…']`, ou les couper avec `messages: false`.

---

## 🧩 Salle 6 — Les ateliers (React, Vue, Angular)

### React

```jsx
import { CoffeeLoaderModal } from 'litha-espresso-pour/react';

<CoffeeLoaderModal open={loading} progress={pct} drink="lungo" onHidden={() => console.log('Servi !')} />
```

Ou avec le hook : `const getLoader = useCoffeeLoader({ drink: 'espresso' }); getLoader().show();`

### Vue 3

```vue
<script setup>
import { CoffeeLoaderModal } from 'litha-espresso-pour/vue';
</script>

<template>
  <CoffeeLoaderModal :open="loading" :progress="pct" :options="{ drink: 'cappuccino' }" @hidden="onDone" />
</template>
```

### Angular (et tous les autres)

Le cœur est en JavaScript pur, il s'invite partout :

```ts
import { Injectable } from '@angular/core';
import { CoffeeLoader } from 'litha-espresso-pour';

@Injectable({ providedIn: 'root' })
export class CoffeeLoaderService {
  private loader = new CoffeeLoader({ locale: 'fr' });
  start() { this.loader.show(); }
  progress(p: number) { this.loader.setProgress(p); }
  done() { return this.loader.complete(); }
}
```

---

## ♿ Salle 7 — Un musée ouvert à toutes et tous

Le sujet de cette 20ᵉ édition le dit clairement : le musée doit être **accessible au plus grand nombre**. Une salle d'attente aussi.

- 🗣️ **Lecteurs d'écran** : la fenêtre est un vrai `role="dialog"` avec un titre. Le début et la fin du chargement sont annoncés une seule fois. Les messages humoristiques, eux, ne sont pas lus en boucle, parce que personne n'a envie d'entendre « npm install crema » dix fois de suite.
- 📊 **Progression lisible** : une barre `role="progressbar"` avec sa valeur réelle, et un pourcentage affiché.
- ⌨️ **Clavier** : le focus entre dans la fenêtre, y reste tant qu'elle est ouverte, puis revient exactement là où vous étiez.
- 🧘 **Mouvement réduit** : si votre système demande moins d'animations (`prefers-reduced-motion`), le café ne coule plus en mouvement et la vapeur ne danse plus. Le verre et la barre continuent de vous dire où en est le chargement.
- 🌙 **Thème sombre** automatique, boutons de 44 px minimum, focus toujours visible.
- 📱 **Responsive**, du téléphone au grand écran.
- 🔇 **Son coupé par défaut**. Personne n'aime un site qui fait du bruit sans prévenir.

---

## 🔧 Les coulisses

Ce que les visiteurs ne voient pas, mais qui fait tenir les murs :

```bash
npm install       # installe les outils
npm test          # lance les tests automatisés (Vitest + jsdom)
npm run build     # fabrique le paquet dans dist/ et met à jour la démo
npm run demo      # ouvre la démo en local
```

- **Zéro dépendance** à l'exécution, ~9 kB compressés
- Formats : **ESM**, **CommonJS**, script **CDN**, plus les **types TypeScript**
- Les dessins sont en **SVG + CSS** : nets à toutes les tailles, légers, et rien ne s'anime quand la fenêtre est fermée
- Le son est **généré** par le navigateur (Web Audio) : aucun fichier audio à télécharger

### Publier sur npm

```bash
npm login
npm publish       # les tests et le build se lancent automatiquement avant
```

> Si le nom `litha-espresso-pour` est déjà pris, changez `name` dans `package.json`
> (par exemple `@votre-compte/litha-espresso-pour`, puis `npm publish --access public`).

### Ouvrir le musée au public (démo en ligne)

Le dossier `demo/` se suffit à lui-même. Sur GitHub : *Settings → Pages → Deploy from a branch → `main` / `/demo`*. Ou glissez le dossier `demo/` sur Netlify Drop.

---

## ☕ Livre d'or

Merci à **Litha Espresso Chartres** pour ce défi, et pour nous avoir rappelé que derrière chaque ligne de code se cache souvent une bonne tasse de café.

Merci à l'équipe de la **Nuit de l'Info** pour vingt ans de nuits blanches, de créativité et de convivialité.

Et merci à vous, visiteur, d'avoir patienté jusqu'ici. Votre café est prêt.

<div align="center">

**Réalisé pendant la nuit du 3 au 4 décembre 2026** · par l'équipe **ya_swaya7**

*Licence MIT : servez-vous, c'est la tournée de la maison.*

</div>

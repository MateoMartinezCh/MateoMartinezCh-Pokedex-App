<div align="center">

<img src="src/assets/logotype.png" alt="PokeMosta" width="320" />

### Browse the complete Pokédex: stats, weaknesses, evolutions, forms and shiny versions.

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![React Router](https://img.shields.io/badge/React_Router-7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com)
[![PokeAPI](https://img.shields.io/badge/Data-PokeAPI-EF5350?style=for-the-badge)](https://pokeapi.co)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://pokedex-mateomartinez.vercel.app/)

**[🔴 Live demo](https://pokedex-mateomartinez.vercel.app/)** · **[🐛 Report a bug](https://github.com/MateoMartinezCh/MateoMartinezCh-Pokedex-App/issues)**

<img src="public/og-image.png" alt="PokeMosta home page" width="900" />

</div>

---

## ✨ Features

- **Complete Pokédex**: every Pokémon, paginated, loaded straight from [PokeAPI](https://pokeapi.co).
- **Instant search**: find any Pokémon by name or Pokédex number.
- **Type filters**: filter by one type, or pick **two types** to see only Pokémon that have both (e.g. Water + Flying).
- **Detail page**: base stats, height/weight, types, **weaknesses, resistances and immunities**.
- **Evolution chains**: including branched ones such as Eevee.
- **Forms and variants**: Mega, Gigantamax, regional (Alola, Galar, Hisui, Paldea) and other varieties.
- **Shiny mode ✨**: switch any Pokémon to its shiny sprite.
- **Light / dark theme**: follows your system setting and remembers your choice.
- **Fast and light**: API responses are cached in memory and duplicate requests are merged.
- **Accessible**: semantic headings, `aria-pressed` filter buttons, visible focus styles.

## 🛠️ Tech stack

| Layer      | Tool                                                                                 |
| ---------- | ------------------------------------------------------------------------------------ |
| UI         | [React 19](https://react.dev)                                                        |
| Build      | [Vite 7](https://vite.dev) + SWC                                                     |
| Styling    | [Tailwind CSS 4](https://tailwindcss.com) + [Flowbite React](https://flowbite-react.com) |
| Routing    | [React Router 7](https://reactrouter.com)                                            |
| Icons      | [React Icons](https://react-icons.github.io/react-icons/)                            |
| Data       | [PokeAPI](https://pokeapi.co) (native `fetch`)                                       |
| Hosting    | [Vercel](https://vercel.com)                                                         |

## 🚀 Getting started

**Requirements:** Node.js 20+ and npm.

```bash
git clone https://github.com/MateoMartinezCh/MateoMartinezCh-Pokedex-App.git
cd MateoMartinezCh-Pokedex-App
npm install
npm run dev
```

Then open http://localhost:5173. No API keys or `.env` file are needed: PokeAPI is public.

| Script            | What it does                         |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the dev server with hot reload |
| `npm run build`   | Build for production into `dist/`    |
| `npm run preview` | Serve the production build locally   |
| `npm run lint`    | Run ESLint                           |

## 🗺️ Routes

| Path           | Page                                  |
| -------------- | ------------------------------------- |
| `/`            | Home                                  |
| `/pokedex`     | Pokédex with search and type filters  |
| `/pokemon/:id` | Pokémon detail                        |
| `/privacy`     | Privacy & cookies                     |
| `*`            | 404                                   |

## 📁 Project structure

```
src/
├── components/
│   ├── Functions/       # Scroll-to-top button, shiny toggle and effect
│   ├── Menus/           # Navbar with dark-mode toggle
│   ├── PokemonCard/     # Pokédex grid, cards and pagination
│   └── PokemonDetail/   # Stats, info grid, evolutions, forms, variants
├── hooks/               # usePokemon, usePokemonList, usePokemonByType, useWeaknesses, useShiny...
├── services/
│   └── pokemonApi.js    # PokeAPI client with in-memory cache
├── utils/
│   └── pokemonUtils.js  # Type colors, type list, image and ID helpers
├── pages/               # Home, Pokedex, Privacy, errors/404
└── App.jsx              # Router
```

## ☁️ Deployment

The app is deployed on **Vercel**. `vercel.json` rewrites every path to `index.html`, so client-side routes like `/pokemon/25` work when you reload the page or open a link directly.

To deploy your own copy, import the repo in Vercel: it detects Vite automatically (build: `npm run build`, output: `dist`).

## 👥 Authors

| | |
| --- | --- |
| **Mateo Martínez**: development and API integration | [GitHub](https://github.com/MateoMartinezCh) · [LinkedIn](https://www.linkedin.com/in/mateo-martinez-chazarra/) |
| **Natalio Rabasco**: original design and color scheme | [GitHub](https://github.com/Natalio-R) · [LinkedIn](https://www.linkedin.com/in/nataliorabasco/) |

Pokémon data and sprites come from [PokeAPI](https://pokeapi.co), a free community-made API.

## ⚖️ Disclaimer

PokeMosta is a non-profit fan project. It is not affiliated with, endorsed or sponsored by Nintendo, Game Freak, Creatures Inc. or The Pokémon Company. Pokémon and Pokémon character names are trademarks of Nintendo. All Pokémon images and content belong to their respective owners.

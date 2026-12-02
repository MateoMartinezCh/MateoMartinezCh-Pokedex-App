import { Link } from "react-router-dom";
import { FiArrowRight, FiGithub, FiLinkedin } from "react-icons/fi";
import { TbChartBar, TbPokeball, TbSparkles } from "react-icons/tb";
import Logotype from "../assets/logotype.png";
import ReactLogo from "../assets/React.webp";
import Tailwind from "../assets/Tailwind.webp";
import Mateo from "../assets/Mateo.webp";

const FEATURES = [
  { icon: TbPokeball, title: "Complete Pokedex", text: "Search every Pokemon and filter them by type." },
  { icon: TbChartBar, title: "All the details", text: "Check the stats, types and weaknesses of each one." },
  { icon: TbSparkles, title: "Evolutions and much more", text: "Discover evolutions, forms and shiny versions." },
];

const DEVELOPERS = [
  {
    name: "Mateo Martínez",
    role: "Junior Frontend Developer",
    description: "Mateo created all the pages based on the design of Natalio and managed everything with the API.",
    photo: Mateo,
    github: "https://github.com/MateoMartinezCh",
    linkedin: "https://www.linkedin.com/in/mateo-martinez-chazarra/",
  },
  {
    name: "Natalio Rabasco",
    role: "Frontend Designer",
    description: "Natalio designed the first skeleton of most of the pages with its styles and color scheme.",
    photo: "https://avatars.githubusercontent.com/u/62501046?v=4",
    github: "https://github.com/Natalio-R",
    linkedin: "https://www.linkedin.com/in/nataliorabasco/",
  },
];

const TECHNOLOGIES = [
  { name: "React", logo: ReactLogo, url: "https://es.react.dev" },
  { name: "Tailwind CSS", logo: Tailwind, url: "https://tailwindcss.com" },
];

const Home = () => {
  return (
    <>
      <title>PokeMosta</title>
      <main>
        <section className="dark:bg-gray-900">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-32 pb-16 lg:grid-cols-2 lg:gap-16 lg:pt-44 lg:pb-24">
            <div className="text-center lg:text-left">
              <span className="mb-6 inline-block rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 dark:bg-gray-800 dark:text-white">
                Developed by Mateo
              </span>
              <h1 className="mb-6 text-5xl font-extrabold tracking-tight text-text-main sm:text-6xl xl:text-7xl">
                PokeMosta
              </h1>
              <p className="mx-auto mb-8 max-w-xl text-lg leading-relaxed text-text-muted lg:mx-0">
                A web app built on PokeAPI, a free community-made Pokemon API, where you can browse the complete Pokedex,
                see the details of each Pokemon, its evolutions and much more.
              </p>
              <div className="flex flex-col justify-center gap-4 sm:flex-row lg:flex-col lg:items-start xl:flex-row xl:items-stretch xl:justify-start">
                <Link
                  to="/pokedex"
                  className="group inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-[1.2rem] font-bold text-white transition hover:shadow-glow-pokemon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  Explore the Pokedex
                  <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                </Link>
                <a
                  href="https://github.com/MateoMartinezCh"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-5 py-3 font-medium text-text-main transition hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-700"
                >
                  <FiGithub />
                  See who did this project
                </a>
              </div>
            </div>

            <div className="mx-auto w-full max-w-lg rounded-2xl border border-border-subtle bg-bg-card p-6 shadow-glow-pokemon sm:p-8">
              <img src={Logotype} alt="" className="mx-auto mb-6 w-full max-w-72" />
              <ul className="divide-y divide-border-subtle">
                {FEATURES.map((feature) => (
                  <li key={feature.title} className="flex items-center gap-4 py-4 last:pb-0">
                    <span className="shrink-0 rounded-xl bg-bg-card-button p-3 text-2xl text-accent">
                      <feature.icon aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="font-bold text-text-main">{feature.title}</h2>
                      <p className="text-sm text-text-muted">{feature.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-white dark:bg-gray-900">
          <div className="mx-auto max-w-5xl px-6 py-16 lg:py-24">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-4xl font-extrabold tracking-tight text-text-main">The developers</h2>
              <p className="text-text-muted sm:text-xl">See who did this project with a little help from a friend</p>
            </div>

            <div className="space-y-10">
              {DEVELOPERS.map(({ name, role, description, photo, github, linkedin }) => (
                <article
                  key={name}
                  className="group mx-auto flex max-w-sm flex-col overflow-hidden rounded-2xl border border-border-subtle bg-bg-card text-center shadow-glow-pokemon md:max-w-none md:flex-row md:text-left md:even:flex-row-reverse md:even:text-right"
                >
                  <img src={photo} alt={name} className="aspect-square w-full shrink-0 object-cover md:w-64 lg:w-80" />
                  <div className="flex flex-1 flex-col justify-center p-6 md:px-10 lg:px-12">
                    <p className="mb-2 text-sm font-semibold tracking-wider text-text-muted uppercase">{role}</p>
                    <h3 className="mb-4 text-2xl font-bold tracking-tight text-text-main lg:text-3xl">
                      <a href={linkedin} className="transition hover:text-accent">{name}</a>
                    </h3>
                    <p className="mb-6 leading-relaxed text-text-muted lg:text-lg">{description}</p>
                    <ul className="flex justify-center gap-3 md:justify-start md:group-even:justify-end">
                      <li>
                        <a
                          href={github}
                          aria-label={`GitHub: ${name}`}
                          className="block rounded-lg bg-bg-card-button p-3 text-xl text-text-main transition hover:bg-bg-card-button-hover"
                        >
                          <FiGithub aria-hidden="true" />
                        </a>
                      </li>
                      <li>
                        <a
                          href={linkedin}
                          aria-label={`LinkedIn: ${name}`}
                          className="block rounded-lg bg-bg-card-button p-3 text-xl text-text-main transition hover:bg-bg-card-button-hover"
                        >
                          <FiLinkedin aria-hidden="true" />
                        </a>
                      </li>
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border-subtle dark:bg-gray-900">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-8 px-6 py-12 md:flex-row">
          <h2 className="font-semibold tracking-wider text-text-muted uppercase">Developed in</h2>
          <ul className="flex gap-6 sm:gap-12">
            {TECHNOLOGIES.map(({ name, logo, url }) => (
              <li key={name}>
                <a href={url} className="group flex flex-col items-center gap-3 text-sm text-text-muted">
                  <img
                    src={logo}
                    alt=""
                    className="h-16 w-28 object-contain opacity-50 grayscale transition group-hover:opacity-100 group-hover:grayscale-0 group-focus-visible:opacity-100 group-focus-visible:grayscale-0"
                  />
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        {/* pb-20 keeps the fixed ScrollTop button off the text */}
        <div className="mx-auto max-w-5xl px-6 pb-20 text-center text-xs leading-relaxed text-text-muted">
          <p className="border-t border-border-subtle pt-6">
            PokeMosta is a non-profit fan project, not affiliated with, endorsed or sponsored by Nintendo, Game Freak,
            Creatures Inc. or The Pokémon Company. Pokémon and Pokémon character names are trademarks of Nintendo. All
            Pokémon images and content belong to their respective owners.
          </p>
          <Link to="/privacy" className="mt-3 inline-block py-1 font-medium text-text-main underline hover:text-accent">
            Privacy &amp; Cookies
          </Link>
        </div>
      </footer>
    </>
  );
};

export default Home;

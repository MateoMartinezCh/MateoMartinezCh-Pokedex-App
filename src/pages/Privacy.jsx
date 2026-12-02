import { useEffect } from "react";
import { Link } from "react-router-dom";

// Both languages must say the same: update them together, along with the date, whenever storage or third parties change.
const LINKEDIN = "https://www.linkedin.com/in/mateo-martinez-chazarra/";
const CLOUDFLARE = "https://www.cloudflare.com/privacypolicy/";
const GITHUB = "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement";
const POKEAPI = "https://pokeapi.co/about";
const AEPD = "https://www.aepd.es/";

const POLICY_STYLES = `scroll-mt-28 rounded-2xl border border-border-subtle bg-bg-card p-6 leading-relaxed
  text-text-muted shadow-glow-pokemon wrap-break-word sm:p-10
  [&_h2]:mb-2 [&_h2]:text-3xl [&_h2]:font-extrabold [&_h2]:text-text-main
  [&_h3]:mt-8 [&_h3]:mb-2 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-text-main
  [&_p]:mb-3 [&_ul]:mb-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5
  [&_strong]:text-text-main [&_a]:text-text-main [&_a]:underline [&_a:hover]:text-accent`;

const Privacy = () => {
  // The link lives at the bottom of Home and the router keeps the scroll position.
  // Braces matter: scrollTo can return a Promise, which React would call as a cleanup.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="mx-auto w-full max-w-4xl px-4 pt-32 pb-20 sm:px-6">
      <title>Privacy & Cookies · PokeMosta</title>
      <Link to="/" className="text-text-muted underline hover:text-accent">Back to Home</Link>
      <h1 className="mt-6 mb-4 text-4xl font-extrabold tracking-tight text-text-main sm:text-5xl">
        Privacy &amp; Cookies
      </h1>
      <nav aria-label="Language" className="mb-10 flex gap-4 font-medium text-text-main">
        <a href="#english" lang="en" className="underline hover:text-accent">English</a>
        <a href="#espanol" lang="es" className="underline hover:text-accent">Español</a>
      </nav>

      <div className="space-y-10">
        <article id="english" lang="en" className={POLICY_STYLES}>
          <h2>Privacy and cookie policy</h2>
          <p>Last updated: 22 November 2026</p>

          <h3>1. Who is responsible</h3>
          <p>
            Mateo Martínez, the individual developer of PokeMosta, based in Spain. For any privacy question or request,
            send a private message through <a href={LINKEDIN}>LinkedIn</a>.
          </p>

          <h3>2. In short</h3>
          <p>
            PokeMosta has no accounts, contact forms, analytics, advertising or tracking. Your data is not sold or used
            to build profiles, and no automated decisions are made about you.
          </p>

          <h3>3. What data is processed and why</h3>
          <ul>
            <li>
              <strong>Connection data:</strong> to show the site, your browser sends your IP address, basic browser
              information and the resource requested (for example, which Pokemon or type you open) to the providers
              listed below. The legal basis is the legitimate interest in delivering a working, secure website with the
              content you came to see (Art. 6.1.f GDPR). Without this data the site cannot be displayed.
            </li>
            <li>
              <strong>Messages you send:</strong> if you write through LinkedIn, your profile and message are used only
              to answer you, based on that same legitimate interest or, for requests to exercise your rights, on a legal
              obligation (Art. 6.1.c GDPR). LinkedIn also processes them under its own policy.
            </li>
          </ul>
          <p>What you type in the search box is filtered in your browser and is not sent to anyone.</p>

          <h3>4. Who receives the data</h3>
          <ul>
            <li><strong>The hosting provider</strong> of this website, which serves its pages and files.</li>
            <li>
              <strong><a href={POKEAPI}>PokeAPI</a></strong>, which provides the Pokemon data through the network of{" "}
              <a href={CLOUDFLARE}>Cloudflare</a>.
            </li>
            <li>
              <strong><a href={GITHUB}>GitHub</a></strong>, which serves the Pokemon images and a developer&apos;s
              profile picture, including on the Home page.
            </li>
          </ul>

          <h3>5. International transfers</h3>
          <p>
            These providers may process data outside the European Economic Area, including in the United States.
            Cloudflare and GitHub state that they rely on the EU-US Data Privacy Framework and on standard contractual
            clauses. You can ask for more information about the other providers through the contact above.
          </p>

          <h3>6. Cookies, storage and cache</h3>
          <ul>
            <li><strong>Cookies:</strong> this website does not set any.</li>
            <li>
              <strong>Theme preference:</strong> only if you press the light/dark button, your choice is saved in your
              browser&apos;s local storage as <code>flowbite-theme-mode</code>. It stays there until you delete it, is
              only used to show that theme and needs no consent, because it is a setting you requested.
            </li>
            <li>
              <strong>Pokemon cache:</strong> data already loaded is kept in the page&apos;s memory to avoid repeated
              requests. It contains no personal data and disappears when you reload or close the page.
            </li>
            <li>
              <strong>Browser cache:</strong> your browser may keep copies of files and responses for a while, as it
              does on any website.
            </li>
          </ul>
          <p>You can delete all of this at any time by clearing this site&apos;s data and the cache in your browser.</p>

          <h3>7. How long data is kept</h3>
          <p>
            PokeMosta has no database of visitors. Each provider keeps connection data for the period set in its own
            policy. Messages are kept only as long as needed to deal with them and to meet any legal obligation.
          </p>

          <h3>8. Your rights</h3>
          <p>
            You can request access, rectification, erasure, restriction and, where applicable, portability of your data
            through the contact above. You will get an answer within one month, extendable where the law allows it. As
            visitors are not identified, you may need to give additional information to locate your data.
          </p>
          <p>
            <strong>
              You can also object at any time, on grounds relating to your particular situation, to processing based on
              legitimate interest.
            </strong>
          </p>
          <p>
            If you think your rights have not been respected, you can complain to the{" "}
            <a href={AEPD}>Spanish Data Protection Agency (AEPD)</a> or to the authority in your country.
          </p>

          <h3>9. Children</h3>
          <p>PokeMosta does not ask anyone, of any age, for personal data and does not use data for marketing.</p>

          <h3>10. External links</h3>
          <p>Websites linked from PokeMosta only receive your data if you open them, and follow their own policies.</p>

          <h3>11. Fan project disclaimer</h3>
          <p>
            PokeMosta is a non-profit fan project, created as a portfolio and for educational purposes. It is not
            affiliated with, endorsed or sponsored by Nintendo, Game Freak, Creatures Inc. or The Pokémon Company.
            Pokémon and Pokémon character names are trademarks of Nintendo. All Pokémon images and content belong to
            their respective owners. Data and sprites come from PokeAPI, an unofficial community project.
          </p>

          <h3>12. Changes</h3>
          <p>If the way this website works changes, this page and its date will be updated.</p>
        </article>

        <article id="espanol" lang="es" className={POLICY_STYLES}>
          <h2>Política de privacidad y cookies</h2>
          <p>Última actualización: 22 de noviembre de 2026</p>

          <h3>1. Responsable</h3>
          <p>
            Mateo Martínez, desarrollador particular de PokeMosta, establecido en España. Para cualquier consulta o
            solicitud sobre privacidad, envía un mensaje privado por <a href={LINKEDIN}>LinkedIn</a>.
          </p>

          <h3>2. En resumen</h3>
          <p>
            PokeMosta no tiene cuentas, formularios de contacto, analítica, publicidad ni seguimiento. Tus datos no se
            venden ni se usan para crear perfiles, y no se toman decisiones automatizadas sobre ti.
          </p>

          <h3>3. Qué datos se tratan y para qué</h3>
          <ul>
            <li>
              <strong>Datos de conexión:</strong> para mostrar la web, tu navegador envía tu dirección IP, información
              básica del navegador y el recurso solicitado (por ejemplo, qué Pokémon o tipo abres) a los proveedores
              indicados más abajo. La base jurídica es el interés legítimo en ofrecer una web segura, que funcione y
              muestre el contenido que has venido a ver (art. 6.1.f RGPD). Sin estos datos no es posible mostrar la web.
            </li>
            <li>
              <strong>Mensajes que envíes:</strong> si escribes por LinkedIn, tu perfil y tu mensaje se usan solo para
              responderte, por ese mismo interés legítimo o, si ejerces tus derechos, por obligación legal (art. 6.1.c
              RGPD). LinkedIn también los trata según su propia política.
            </li>
          </ul>
          <p>Lo que escribes en el buscador se filtra en tu navegador y no se envía a nadie.</p>

          <h3>4. Quién recibe los datos</h3>
          <ul>
            <li><strong>El proveedor de alojamiento</strong> de esta web, que sirve sus páginas y archivos.</li>
            <li>
              <strong><a href={POKEAPI}>PokeAPI</a></strong>, que proporciona los datos de los Pokémon a través de la
              red de <a href={CLOUDFLARE}>Cloudflare</a>.
            </li>
            <li>
              <strong><a href={GITHUB}>GitHub</a></strong>, que sirve las imágenes de los Pokémon y la foto de perfil de
              un desarrollador, también en la página de inicio.
            </li>
          </ul>

          <h3>5. Transferencias internacionales</h3>
          <p>
            Estos proveedores pueden tratar datos fuera del Espacio Económico Europeo, incluido Estados Unidos.
            Cloudflare y GitHub declaran acogerse al Marco de Privacidad de Datos UE-EE. UU. y a cláusulas
            contractuales tipo. Puedes pedir más información sobre los demás proveedores a través del contacto
            indicado.
          </p>

          <h3>6. Cookies, almacenamiento y caché</h3>
          <ul>
            <li><strong>Cookies:</strong> esta web no instala ninguna.</li>
            <li>
              <strong>Preferencia de tema:</strong> solo si pulsas el botón de tema claro/oscuro, tu elección se guarda
              en el almacenamiento local del navegador como <code>flowbite-theme-mode</code>. Permanece hasta que la
              borres, solo sirve para mostrar ese tema y no necesita consentimiento, porque es un ajuste que has
              solicitado tú.
            </li>
            <li>
              <strong>Caché de Pokémon:</strong> los datos ya cargados se guardan en la memoria de la página para no
              repetir peticiones. No contiene datos personales y desaparece al recargar o cerrar la página.
            </li>
            <li>
              <strong>Caché del navegador:</strong> tu navegador puede guardar copias de archivos y respuestas durante
              un tiempo, como en cualquier web.
            </li>
          </ul>
          <p>Puedes borrar todo esto cuando quieras eliminando los datos del sitio y la caché en tu navegador.</p>

          <h3>7. Conservación</h3>
          <p>
            PokeMosta no tiene base de datos de visitantes. Cada proveedor conserva los datos de conexión el plazo que
            fije su propia política. Los mensajes se conservan solo lo necesario para atenderlos y cumplir las
            obligaciones legales.
          </p>

          <h3>8. Tus derechos</h3>
          <p>
            Puedes solicitar el acceso, la rectificación, la supresión, la limitación y, cuando proceda, la portabilidad
            de tus datos a través del contacto indicado. Recibirás respuesta en el plazo de un mes, ampliable cuando la
            ley lo permita. Como no se identifica a los visitantes, puede que tengas que aportar información adicional
            para localizar tus datos.
          </p>
          <p>
            <strong>
              También puedes oponerte en cualquier momento, por motivos relacionados con tu situación particular, a los
              tratamientos basados en el interés legítimo.
            </strong>
          </p>
          <p>
            Si crees que no se han respetado tus derechos, puedes reclamar ante la{" "}
            <a href={AEPD}>Agencia Española de Protección de Datos (AEPD)</a> o ante la autoridad de tu país.
          </p>

          <h3>9. Menores</h3>
          <p>PokeMosta no pide datos personales a nadie, tenga la edad que tenga, ni los usa con fines comerciales.</p>

          <h3>10. Enlaces externos</h3>
          <p>Las webs enlazadas desde PokeMosta solo reciben tus datos si las abres y se rigen por sus propias políticas.</p>

          <h3>11. Aviso de proyecto fan</h3>
          <p>
            PokeMosta es un proyecto fan sin ánimo de lucro, creado como portfolio y con fines educativos. No está
            afiliado, respaldado ni patrocinado por Nintendo, Game Freak, Creatures Inc. ni The Pokémon Company. Pokémon
            y los nombres de sus personajes son marcas de Nintendo. Las imágenes y contenidos de Pokémon pertenecen a
            sus respectivos titulares. Los datos y sprites se obtienen de PokeAPI, un proyecto comunitario no oficial.
          </p>

          <h3>12. Cambios</h3>
          <p>Si cambia el funcionamiento de esta web, se actualizarán esta página y su fecha.</p>
        </article>
      </div>
    </main>
  );
};

export default Privacy;

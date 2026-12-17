import Link from "next/link";
import { withBase } from "@/lib/config";
import { CategoryGridModal } from "@/components/CategoryGridModal";

export default function Accueil() {
  return (
    <>
      <section
        id="accueil"
        className="hero"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(30,8,6,0.28), rgba(30,8,6,0.6)), url(${withBase(
            "/images/hero.webp"
          )})`,
        }}
      >
        <div className="hero-contenu">
          <h1>Joyeux Noël !</h1>
          <p className="slogan">Un petit mot, un grand bonheur…</p>
          <p className="hero-texte">
            Offrez plus qu&apos;un cadeau : offrez une émotion. Créez en
            quelques secondes une carte de vœux personnalisée et envoyez-la à
            ceux qui comptent pour vous, où qu&apos;ils soient.
          </p>
          <Link href={`${withBase("/creer/")}?cat=amis`} className="btn">
            Commencer maintenant
          </Link>
        </div>
      </section>

      <section id="partager" className="section curve-doree">
        <div className="contenu-limite">
          <p className="sur-titre">Partager</p>
          <h2>Pour qui est votre carte ?</h2>
          <p className="section-texte">
            Choisissez une catégorie, personnalisez librement le message, puis
            partagez votre lien unique. Chaque carte est destinée à une seule
            personne — c&apos;est ce qui la rend précieuse.
          </p>
          <CategoryGridModal />
        </div>
      </section>

      <section id="etapes" className="section curve-doree">
        <div className="contenu-limite">
          <p className="sur-titre">Simple et rapide</p>
          <h2>Comment ça marche ?</h2>
          <ol className="grille-etapes">
            <li>
              <span>1</span>
              <h3>Choisis une catégorie</h3>
              <p>
                Amour, parents, amis ou collègues : chaque carte a son ton, son
                décor et son message.
              </p>
            </li>
            <li>
              <span>2</span>
              <h3>Écris ton message</h3>
              <p>
                Un message est déjà proposé pour vous. Personnalisez-le
                librement, en vos propres mots.
              </p>
            </li>
            <li>
              <span>3</span>
              <h3>Partage ton lien</h3>
              <p>
                Copiez le lien unique de la carte ou envoyez-le directement sur
                WhatsApp, Facebook et plus.
              </p>
            </li>
          </ol>
        </div>
      </section>

      <section id="apropos" className="section apropos">
        <div className="contenu-limite">
          <h2>« La magie du partage »</h2>
          <p>
            Née à Lubumbashi, LUBUM NOËL célèbre ce qui compte vraiment pendant
            les fêtes : les liens qui nous unissent. Pas d&apos;inscription, pas
            de publicité — juste un mot écrit avec le cœur, glissé dans une
            enveloppe numérique, et remis à la personne qui mérite de le lire.
            Aucune inscription obligatoire. Créez autant de cartes que vous le
            souhaitez, chacune destinée à une personne unique.
          </p>
        </div>
      </section>

      <footer id="contact" className="pied">
        <p className="mention">
          Développé par{" "}
          <a
            href="https://codeur-x.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Codeur X
          </a>
        </p>
      </footer>
    </>
  );
}

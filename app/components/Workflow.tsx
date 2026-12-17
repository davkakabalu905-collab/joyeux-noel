"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { CATEGORIES, getCategory } from "@/lib/messages";
import { createCard, dbEnabled } from "@/lib/cards";
import { withBase } from "@/lib/config";

const MAX_MESSAGE = 600;

export default function Workflow() {
  const params = useSearchParams();
  const initiale = useMemo(() => getCategory(params.get("cat")), [params]);

  const [catId, setCatId] = useState(initiale.id);
  const [de, setDe] = useState("");
  const [pour, setPour] = useState("");
  const [message, setMessage] = useState(initiale.message);
  const [envoi, setEnvoi] = useState<"repos" | "envoi">("repos");
  const [erreur, setErreur] = useState("");
  const [lien, setLien] = useState("");
  const [copie, setCopie] = useState(false);

  const cat = getCategory(catId);

  function changerCategorie(id: typeof catId) {
    setCatId(id);
    setMessage(getCategory(id).message);
  }

  async function creerCarte(e: React.FormEvent) {
    e.preventDefault();
    setErreur("");
    if (!de.trim() || !pour.trim() || !message.trim()) {
      setErreur(
        "Merci de remplir votre nom, celui du destinataire et le message."
      );
      return;
    }
    setEnvoi("envoi");
    try {
      const l = await createCard({
        category: catId,
        from: de.trim(),
        to: pour.trim(),
        message: message.trim(),
      });
      setLien(l);
    } catch (err) {
      setErreur(
        "La création de la carte a échoué. Vérifiez votre connexion puis réessayez."
      );
      console.error(err);
    } finally {
      setEnvoi("repos");
    }
  }

  async function copierLien() {
    try {
      await navigator.clipboard.writeText(lien);
    } catch {
      const champ = document.getElementById("lien-carte") as HTMLInputElement;
      champ?.select();
      document.execCommand?.("copy");
    }
    setCopie(true);
    setTimeout(() => setCopie(false), 2200);
  }

  const texteWhatsApp = encodeURIComponent(
    `🎁 ${pour.trim()} , vous avez reçu une surprise de Noël ! Ouvrez votre carte LUBUM NOËL : ${lien}`
  );

  function reinitialiser() {
    setLien("");
    setDe("");
    setPour("");
    setMessage(cat.message);
  }

  if (lien) {
    return (
      <main className="page-formulaire">
        <header className="entete-form">
          <Link href={withBase("/")} className="logo">
            LUBUM <span>NOËL</span>
          </Link>
        </header>
        <section className="succes">
          <p className="etoiles">✨🎁✨</p>
          <h1>Votre carte est prête !</h1>
          <p>
            Copiez le lien ci-dessous et envoyez-le à {pour.trim()}. À son
            ouverture, une enveloppe l&apos;attendra… avec votre message à
            l&apos;intérieur.
          </p>
          <div className="boite-lien">
            <input id="lien-carte" readOnly value={lien} onClick={(e) => (e.target as HTMLInputElement).select()} />
            <button onClick={copierLien}>{copie ? "Copié ✓" : "Copier le lien"}</button>
          </div>
          <div className="actions-partage">
            <a className="btn-whatsapp" href={`https://wa.me/?text=${texteWhatsApp}`} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <a
              className="btn-facebook"
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(lien)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
            {"share" in navigator && (
              <button
                className="btn-partager"
                onClick={() =>
                  navigator.share({
                    title: "LUBUM NOËL",
                    text: `🎁 Une surprise de Noël vous attend !`,
                    url: lien,
                  })
                }
              >
                Partager…
              </button>
            )}
          </div>
          <div className="liens-bas">
            <a href={lien}>Ouvrir la carte</a>
            <button onClick={reinitialiser}>Créer une autre carte</button>
            <Link href={withBase("/")}>Retour à l&apos;accueil</Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="page-formulaire">
      <header className="entete-form">
        <Link href={withBase("/")} className="logo">
          LUBUM <span>NOËL</span>
        </Link>
        <Link href={withBase("/")} className="lien-retour">
          ← Accueil
        </Link>
      </header>

      <form className="formulaire" onSubmit={creerCarte}>
        <p className="sur-titre">{cat.target}</p>
        <h1>Créer ma carte</h1>

        <div className="choix-cats" role="radiogroup" aria-label="Catégorie de la carte">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              className={c.id === catId ? "actif" : ""}
              onClick={() => changerCategorie(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>

        {erreur && <p className="erreur">{erreur}</p>}

        <div className="champ">
          <label htmlFor="de">Votre nom (expéditeur)</label>
          <input
            id="de"
            value={de}
            onChange={(e) => setDe(e.target.value)}
            maxLength={60}
            placeholder="Ex. : Grace"
            autoComplete="name"
            required
          />
        </div>

        <div className="champ">
          <label htmlFor="pour">Nom du destinataire</label>
          <input
            id="pour"
            value={pour}
            onChange={(e) => setPour(e.target.value)}
            maxLength={60}
            placeholder="Ex. : Papa et Maman"
            required
          />
        </div>

        <div className="champ">
          <label htmlFor="message">Votre message de Noël</label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value.slice(0, MAX_MESSAGE))}
            required
          />
          <p className="compteur">
            {message.length} / {MAX_MESSAGE} caractères
          </p>
        </div>

        <button className="btn" type="submit" disabled={envoi === "envoi"}>
          {envoi === "envoi" ? "Création en cours…" : "Créer ma carte"}
        </button>
        {dbEnabled && (
          <p className="compteur" style={{ textAlign: "center", marginTop: "0.9rem" }}>
            Aucune inscription requise — votre carte est enregistrée et son lien
            unique vous est remis.
          </p>
        )}
      </form>
    </main>
  );
}

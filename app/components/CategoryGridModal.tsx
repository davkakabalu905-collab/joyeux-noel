"use client";

import { useEffect, useState } from "react";
import { CATEGORIES, type Category } from "@/lib/messages";
import { createCard } from "@/lib/cards";
import { withBase } from "@/lib/config";

const MAX_MESSAGE = 600;

export function CategoryGridModal() {
  const [selected, setSelected] = useState<Category | null>(null);
  const [de, setDe] = useState("");
  const [pour, setPour] = useState("");
  const [message, setMessage] = useState("");
  const [envoi, setEnvoi] = useState<"repos" | "envoi">("repos");
  const [erreur, setErreur] = useState("");
  const [lien, setLien] = useState("");
  const [copie, setCopie] = useState(false);

  function ouvrirModal(cat: Category) {
    setSelected(cat);
    setDe("");
    setPour("");
    setMessage(cat.message);
    setErreur("");
    setLien("");
    setCopie(false);
  }

  function fermerModal() {
    setSelected(null);
  }

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") fermerModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  async function creerCarte(e: React.FormEvent) {
    e.preventDefault();
    if (!selected) return;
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
        category: selected.id,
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
      const champ = document.getElementById(
        "modal-lien-carte"
      ) as HTMLInputElement;
      champ?.select();
      document.execCommand?.("copy");
    }
    setCopie(true);
    setTimeout(() => setCopie(false), 2200);
  }

  const texteWhatsApp = encodeURIComponent(
    `${pour.trim()}, vous avez reçu une surprise de Noël ! Ouvrez votre carte : ${lien}`
  );

  return (
    <>
      <div className="grille-categories">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => ouvrirModal(c)}
            className="carte-cat"
            style={{ backgroundImage: `url(${withBase(c.image)})` }}
          >
            <div className="carte-cat-texte">
              <h3>{c.label}</h3>
              <p>{c.target}</p>
              <span>Créer cette carte →</span>
            </div>
          </button>
        ))}
      </div>

      {selected && (
        <div
          className="cat-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cat-modal-title"
          onClick={fermerModal}
        >
          <div
            className="cat-modal"
            style={{
              backgroundImage: `linear-gradient(180deg, rgba(24,10,6,0.58), rgba(24,10,6,0.92)), url(${withBase(
                selected.image
              )})`,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="cat-modal-close"
              aria-label="Fermer"
              onClick={fermerModal}
            >
              ×
            </button>

            <div className="cat-modal-content">
              <p className="cat-modal-target">{selected.target}</p>
              <h3 id="cat-modal-title">{selected.label}</h3>

              {!lien ? (
                <form className="cat-modal-form" onSubmit={creerCarte}>
                  <label>
                    <span>De (ton nom)</span>
                    <input
                      type="text"
                      value={de}
                      onChange={(e) => setDe(e.target.value)}
                      placeholder="Ex : Sarah"
                      maxLength={60}
                      required
                    />
                  </label>
                  <label>
                    <span>Pour (nom du destinataire)</span>
                    <input
                      type="text"
                      value={pour}
                      onChange={(e) => setPour(e.target.value)}
                      placeholder="Ex : Marc"
                      maxLength={60}
                      required
                    />
                  </label>
                  <label>
                    <span>Ton message ({message.length}/{MAX_MESSAGE})</span>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={4}
                      maxLength={MAX_MESSAGE}
                      required
                    />
                  </label>
                  {erreur && <p className="cat-modal-error">{erreur}</p>}
                  <button
                    type="submit"
                    className="btn"
                    disabled={envoi === "envoi"}
                  >
                    {envoi === "envoi" ? "Création..." : "Créer ma carte →"}
                  </button>
                </form>
              ) : (
                <div className="cat-modal-succes">
                  <p className="cat-modal-message">
                    Votre carte pour <strong>{pour.trim()}</strong> est prête.
                  </p>
                  <div className="boite-lien">
                    <input
                      id="modal-lien-carte"
                      readOnly
                      value={lien}
                      onClick={(e) => (e.target as HTMLInputElement).select()}
                    />
                    <button type="button" onClick={copierLien}>
                      {copie ? "Copié" : "Copier"}
                    </button>
                  </div>
                  <div className="cat-modal-actions">
                    <a
                      className="btn-whatsapp"
                      href={`https://wa.me/?text=${texteWhatsApp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.11.55 4.17 1.6 5.98L0 24l6.23-1.63a11.9 11.9 0 0 0 5.83 1.49h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.2-1.24-6.2-3.51-8.42ZM12.07 21.84h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.7.97.99-3.6-.24-.37a9.88 9.88 0 0 1-1.52-5.28c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.9-9.91 9.9Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
                      </svg>
                      Envoyer sur WhatsApp
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

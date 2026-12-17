"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getCard, getCardFromQuery, dbEnabled, type CardData } from "@/lib/cards";
import { withBase } from "@/lib/config";

type Etat = "chargement" | "introuvable" | "enveloppe" | "ouverture" | "carte";

export default function CardReveal({
  carteInitiale,
  carteId,
}: {
  carteInitiale?: CardData | null;
  carteId?: string;
}) {
  const [carte, setCarte] = useState<CardData | null>(carteInitiale ?? null);
  const [etat, setEtat] = useState<Etat>(
    carteInitiale ? "enveloppe" : "chargement"
  );
  const minuterie = useRef<ReturnType<typeof setTimeout> | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (etat !== "carte") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    type Particle = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      alpha: number;
      color: string;
      size: number;
    };
    const colors = ["#ffd166", "#ffbe0b", "#fb5607", "#ff006e", "#ffffff", "#8ecae6"];
    const particles: Particle[] = [];

    const burst = (cx: number, cy: number) => {
      for (let i = 0; i < 42; i++) {
        const angle = (Math.PI * 2 * i) / 42 + Math.random() * 0.2;
        const speed = 1.8 + Math.random() * 4.5;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: 2 + Math.random() * 2.5,
        });
      }
    };

    burst(canvas.width * 0.25, canvas.height * 0.3);
    burst(canvas.width * 0.75, canvas.height * 0.28);
    const interval = setInterval(() => {
      burst(
        canvas.width * (0.15 + Math.random() * 0.7),
        canvas.height * (0.15 + Math.random() * 0.35)
      );
    }, 1100);

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.05;
        p.alpha -= 0.014;
        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(loop);
    };
    animId = requestAnimationFrame(loop);

    return () => {
      clearInterval(interval);
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [etat]);

  useEffect(() => {
    if (carte) return;
    if (!carteId) {
      const params = new URLSearchParams(window.location.search);
      const decoded = getCardFromQuery(params.get("d"));
      if (decoded) {
        setCarte(decoded);
        setEtat("enveloppe");
      } else {
        setEtat("introuvable");
      }
      return;
    }
    let vivant = true;
    getCard(carteId)
      .then((c) => {
        if (!vivant) return;
        if (c) {
          setCarte(c);
          setEtat("enveloppe");
        } else {
          setEtat("introuvable");
        }
      })
      .catch(() => vivant && setEtat("introuvable"));
    return () => {
      vivant = false;
    };
  }, [carte, carteId]);

  useEffect(
    () => () => {
      if (minuterie.current) clearTimeout(minuterie.current);
    },
    []
  );

  function jouerMusiqueNoel() {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      // Mélodie douce "We Wish You a Merry Christmas" (fréquences en Hz, durée en s)
      const notes: [number, number][] = [
        [392, 0.25], [523.25, 0.25], [523.25, 0.14], [587.33, 0.14],
        [523.25, 0.14], [493.88, 0.14], [440, 0.25], [440, 0.25],
        [440, 0.25], [587.33, 0.25], [587.33, 0.14], [659.25, 0.14],
        [587.33, 0.14], [523.25, 0.14], [493.88, 0.25], [392, 0.25],
        [392, 0.25], [659.25, 0.25], [659.25, 0.14], [698.46, 0.14],
        [659.25, 0.14], [587.33, 0.14], [523.25, 0.25], [440, 0.25],
        [392, 0.14], [392, 0.14], [440, 0.25], [587.33, 0.25],
        [493.88, 0.25], [523.25, 0.55],
      ];
      let t = ctx.currentTime + 0.05;
      for (const [freq, dur] of notes) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.exponentialRampToValueAtTime(0.12, t + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + dur + 0.02);
        t += dur + 0.04;
      }
    } catch {}
  }

  function ouvrir() {
    if (etat !== "enveloppe") return;
    jouerMusiqueNoel();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setEtat("carte");
      return;
    }
    setEtat("ouverture");
    minuterie.current = setTimeout(() => setEtat("carte"), 1250);
  }

  if (etat === "chargement") {
    return <div className="chargement">Ouverture de votre surprise…</div>;
  }

  if (etat === "introuvable" || !carte) {
    return (
      <main className="scene">
        <div className="erreur-carte">
          <p className="etoiles">🎄</p>
          <h1>Cette carte est introuvable</h1>
          <p>
            Le lien a peut-être été mal copié, ou la carte n&apos;existe plus.
          </p>
          <Link href={withBase("/")} className="btn">
            Créer ma propre carte
          </Link>
        </div>
      </main>
    );
  }

  const lienPage = typeof window !== "undefined" ? window.location.href : "";

  if (etat !== "carte") {
    return (
      <main className="scene">
        <div className="scene-intro">
          <h1>Tu as reçu une surprise de Noël !</h1>
          <p>
            {dbEnabled
              ? `${carte.from} t'a envoyé quelque chose de spécial.`
              : "Quelqu'un pense à toi en cette belle fête."}
          </p>
        </div>
        <button
          type="button"
          className={`zone-enveloppe ${etat === "ouverture" ? "ouverture" : ""}`}
          onClick={ouvrir}
          aria-label="Ouvrir l'enveloppe"
        >
          <img src={withBase("/images/enveloppe.webp")} alt="Enveloppe de Noël scellée de cire dorée" />
          <span className="sceau" aria-hidden="true" />
          {etat === "enveloppe" && (
            <span className="indice">Touchez l&apos;enveloppe pour ouvrir ✦</span>
          )}
        </button>
      </main>
    );
  }

  return (
    <main className="scene">
      <canvas
        ref={canvasRef}
        className="confetti-layer"
        aria-hidden="true"
      />
      <div className="carte-finale" style={{ backgroundImage: `url(${withBase("/images/carte-noel.webp")})` }}>
        <div className="carte-contenu">
          <p className="destinataire">Pour {carte.to}</p>
          <p className="message">{carte.message}</p>
          <p className="expediteur">{carte.from}</p>
        </div>
      </div>
      <div className="actions-carte">
        <a
          className="btn-whatsapp"
          href={`https://wa.me/?text=${encodeURIComponent(
            `${carte.from} t'a envoyé une carte de Noël magnifique ! Ouvre-la ici : ${lienPage}`
          )}`}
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
          Partager cette carte
        </a>
        <Link className="btn-or" href={withBase("/")}>
          Écrire un message pour un proche
        </Link>
      </div>
    </main>
  );
}

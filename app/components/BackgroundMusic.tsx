"use client";

import { useEffect, useRef, useState } from "react";
import { withBase } from "@/lib/config";

export function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.55;

    const tryPlay = () => {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    };

    tryPlay();

    const onFirstInteract = () => {
      if (audio.paused) {
        tryPlay();
      }
      window.removeEventListener("pointerdown", onFirstInteract);
      window.removeEventListener("touchstart", onFirstInteract);
      window.removeEventListener("scroll", onFirstInteract);
      window.removeEventListener("keydown", onFirstInteract);
    };

    window.addEventListener("pointerdown", onFirstInteract);
    window.addEventListener("touchstart", onFirstInteract, { passive: true });
    window.addEventListener("scroll", onFirstInteract, { passive: true });
    window.addEventListener("keydown", onFirstInteract);
    return () => {
      window.removeEventListener("pointerdown", onFirstInteract);
      window.removeEventListener("touchstart", onFirstInteract);
      window.removeEventListener("scroll", onFirstInteract);
      window.removeEventListener("keydown", onFirstInteract);
    };
  }, []);

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    } else {
      audio.pause();
      setPlaying(false);
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={withBase("/music/first-noel.mp3")}
        loop
        preload="metadata"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Couper la musique" : "Lancer la musique"}
        title={playing ? "Couper la musique" : "Lancer la musique"}
        style={{
          position: "fixed",
          bottom: "1rem",
          right: "1rem",
          zIndex: 900,
          width: "2.6rem",
          height: "2.6rem",
          borderRadius: "999px",
          border: "1px solid rgba(255, 255, 255, 0.35)",
          background: "rgba(24, 10, 6, 0.72)",
          color: "#fff",
          cursor: "pointer",
          display: "grid",
          placeItems: "center",
          backdropFilter: "blur(6px)",
        }}
      >
        {playing ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
          </svg>
        )}
      </button>
    </>
  );
}

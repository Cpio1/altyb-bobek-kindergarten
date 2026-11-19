"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useI18n } from "@/lib/i18n/LanguageProvider";

/** Видео с управлением звуком: автозапуск без звука (требование мобильных браузеров), кнопки звук/пауза. */
export function VideoPlayer({ src, poster, label }: { src: string; poster?: string | null; label: string }) {
  const { t } = useI18n();
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause(); // onPause обновит состояние кнопки
    }
  }, []);

  if (failed) return null;

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted && v.paused) v.play().catch(() => undefined);
  };
  const togglePlay = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => undefined);
    else v.pause();
  };

  return (
    <>
      <video
        ref={ref}
        className="absolute inset-0 size-full object-cover"
        src={src}
        poster={poster ?? undefined}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      <div className="absolute right-3 bottom-3 z-10 flex gap-2">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? t.hero.pause : t.hero.play}
          className="grid size-11 place-items-center rounded-full bg-white/90 text-ink shadow-md backdrop-blur"
        >
          {playing ? <Pause className="size-5" aria-hidden /> : <Play className="size-5" aria-hidden />}
        </button>
        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={!muted}
          aria-label={muted ? t.hero.soundOn : t.hero.soundOff}
          className="flex h-11 items-center gap-2 rounded-full bg-white/90 px-3.5 text-sm font-extrabold text-ink shadow-md backdrop-blur"
        >
          {muted ? <VolumeX className="size-5" aria-hidden /> : <Volume2 className="size-5" aria-hidden />}
          <span className="hidden sm:inline">{muted ? t.hero.soundOn : t.hero.soundOff}</span>
        </button>
      </div>
    </>
  );
}


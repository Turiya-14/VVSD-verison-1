"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { cx } from "./ui";

type VoiceTrack = { src: string | null; transcript: string };

/**
 * "Hear it": a 15 second reminder call to a grandparent, in Marathi and Hindi.
 * The audio file is only fetched when someone presses play.
 */
export function VoiceSample({ tracks, page }: { tracks: { mr: VoiceTrack; hi: VoiceTrack }; page: string }) {
  const t = useTranslations("media");
  const [lang, setLang] = useState<"mr" | "hi">("mr");
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audio = useRef<HTMLAudioElement | null>(null);
  const track_ = tracks[lang];

  const stop = () => {
    audio.current?.pause();
    setPlaying(false);
  };

  const toggle = () => {
    if (!track_.src) return;
    if (playing) return stop();
    if (!audio.current || audio.current.dataset.lang !== lang) {
      audio.current?.pause();
      const a = new Audio(track_.src);
      a.dataset.lang = lang;
      a.ontimeupdate = () => setProgress(a.duration ? a.currentTime / a.duration : 0);
      a.onended = () => {
        setPlaying(false);
        setProgress(0);
      };
      audio.current = a;
    }
    void audio.current.play().then(() => {
      setPlaying(true);
      track("voice_play", { language: lang, page });
    });
  };

  return (
    <div className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label={t("voiceLanguage")} className="flex rounded-full border border-ink/15 p-1">
          {(["mr", "hi"] as const).map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={lang === l}
              onClick={() => {
                stop();
                setProgress(0);
                setLang(l);
              }}
              className={cx("rounded-full px-4 py-1.5 text-sm font-semibold", lang === l ? "bg-maroon text-white" : "text-ink-soft")}
            >
              {t(`voiceLang.${l}`)}
            </button>
          ))}
        </div>
        <p className="text-sm text-ink-soft">{t("voiceLength")}</p>
      </div>

      <div className="mt-6 flex items-center gap-4">
        <button
          type="button"
          onClick={toggle}
          disabled={!track_.src}
          aria-label={playing ? t("pause") : t("playVoice", { language: t(`voiceLang.${lang}`) })}
          className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-maroon text-white shadow-md transition-transform enabled:hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <svg aria-hidden viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
            {playing ? <path d="M7 5h3v14H7zM14 5h3v14h-3z" /> : <path d="M8 5v14l11-7z" />}
          </svg>
        </button>
        <div className="flex-1">
          <div className="h-1.5 overflow-hidden rounded-full bg-maroon-tint">
            <div className="h-full bg-maroon transition-[width]" style={{ width: `${progress * 100}%` }} />
          </div>
          <p className="mt-2 text-sm text-ink-soft">{track_.src ? t("voiceCaption") : t("voiceComingSoon")}</p>
        </div>
      </div>

      <figure className="mt-6 rounded-xl bg-cream p-4">
        <figcaption className="text-xs font-semibold tracking-wider text-maroon uppercase">{t("transcript")}</figcaption>
        <blockquote lang={lang} className="mt-2 leading-relaxed text-ink">
          {track_.transcript}
        </blockquote>
      </figure>
    </div>
  );
}

/** Poster first; the video file is only requested after a tap. */
export function VideoOnTap({
  src,
  poster,
  title,
  id,
  className,
}: {
  src: string | null;
  poster: string;
  title: string;
  id: string;
  className?: string;
}) {
  const t = useTranslations("media");
  const [on, setOn] = useState(false);

  if (on && src) {
    return (
      <video
        src={src}
        poster={poster}
        controls
        autoPlay
        playsInline
        className={cx("h-full w-full rounded-2xl bg-ink object-cover", className)}
        aria-label={title}
      />
    );
  }

  return (
    <button
      type="button"
      disabled={!src}
      onClick={() => {
        setOn(true);
        track("video_play", { video: id });
      }}
      aria-label={src ? t("playVideo", { title }) : `${title}: ${t("videoComingSoon")}`}
      className={cx("group relative block h-full w-full overflow-hidden rounded-2xl bg-cream disabled:cursor-default", className)}
    >
      <Image src={poster} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      <span className="absolute inset-0 bg-ink/25" />
      <span className="absolute inset-0 grid place-items-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-white/95 text-maroon shadow-lg transition-transform group-enabled:group-hover:scale-105">
          <svg aria-hidden viewBox="0 0 24 24" className="ml-1 h-7 w-7" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </span>
      {!src && (
        <span className="absolute inset-x-3 bottom-3 rounded-lg bg-white/90 px-3 py-1.5 text-center text-sm font-semibold text-ink">
          {t("videoComingSoon")}
        </span>
      )}
    </button>
  );
}

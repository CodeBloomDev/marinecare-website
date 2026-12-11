"use client";

import { Pause, Play } from "lucide-react";
import { useRef, useState } from "react";
import { copy } from "@/data/copy";

export function HeroVideo({ src }: { src: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  if (failed) return null;

  async function toggle() {
    const clip = video.current;
    if (!clip) return;
    if (!clip.paused) return clip.pause();
    try {
      await clip.play();
    } catch {
      setFailed(true);
    }
  }

  return (
    <>
      <video
        ref={video}
        src={src}
        className="heroClip"
        data-started={started}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        onPlaying={() => {
          setStarted(true);
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      <button type="button" className="heroToggle" onClick={toggle}>
        {playing ? <Pause aria-hidden /> : <Play aria-hidden />}
        {playing ? copy.pauseHero : copy.playHero}
      </button>
    </>
  );
}

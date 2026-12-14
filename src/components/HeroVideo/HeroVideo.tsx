"use client";

import { useState, useSyncExternalStore } from "react";
import { heroMedia } from "@/data/hero";
import { heroPlayback, subscribeToHeroPlayback } from "./HeroVideo.utils";

export function HeroVideo() {
  const mode = useSyncExternalStore(
    subscribeToHeroPlayback,
    heroPlayback,
    () => "poster",
  );
  return mode === "poster" ? null : (
    <Playback key={mode} mobile={mode === "mobile"} />
  );
}

function Playback({ mobile }: { mobile: boolean }) {
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed) return null;
  return (
    <video
      className="heroClip"
      data-started={started}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
      onPlaying={() => setStarted(true)}
      onError={() => setFailed(true)}
    >
      {!mobile && <source src={heroMedia.desktopWebm} type="video/webm" />}
      <source
        src={mobile ? heroMedia.mobileMp4 : heroMedia.desktopMp4}
        type="video/mp4"
        onError={() => setFailed(true)}
      />
    </video>
  );
}

"use client";
import Image from "next/image";
import { Images } from "lucide-react";
import { useState } from "react";
import { copy } from "@/data/copy";
import { AlbumDialog } from "./AlbumDialog";
import type { AlbumPhoto } from "./Album.types";

type Props = {
  title: string;
  cover: { src: string; alt: string };
  photos: AlbumPhoto[];
};

export function Album({ title, cover, photos }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className="albumCover"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        <Image src={cover.src} alt={cover.alt} width={800} height={533} />
        <span className="button">
          <Images aria-hidden />
          {copy.album.view(photos.length)}
        </span>
      </button>
      {open && (
        <AlbumDialog
          title={title}
          photos={photos}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}

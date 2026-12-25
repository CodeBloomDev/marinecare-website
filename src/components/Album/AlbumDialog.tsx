import { LayoutGrid, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { copy } from "@/data/copy";
import { AlbumGrid } from "./AlbumGrid";
import { AlbumViewer } from "./AlbumViewer";
import { morph, onBackdrop } from "./Album.utils";
import type { AlbumPhoto } from "./Album.types";

type Props = { title: string; photos: AlbumPhoto[]; onClose: () => void };

export function AlbumDialog({ title, photos, onClose }: Props) {
  const c = copy.album;
  const many = photos.length > 1;
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const [at, setAt] = useState(0);
  const [large, setLarge] = useState(!many);

  useEffect(() => dialog.current?.showModal(), []);

  function enlarge(index: number) {
    // Marks the chosen thumbnail first, so the photo grows from it.
    flushSync(() => setAt(index));
    morph(() => setLarge(true));
  }
  function showAll() {
    morph(() => setLarge(false));
  }

  return (
    <dialog
      ref={dialog}
      className="album"
      aria-labelledby={titleId}
      onClose={onClose}
      onCancel={(event) => {
        if (!large || !many) return;
        event.preventDefault();
        showAll();
      }}
      onClick={({ target, clientX, clientY }) => {
        if (!onBackdrop(target as Element, clientX, clientY)) return;
        if (large && many) showAll();
        else dialog.current?.close();
      }}
    >
      <div className="albumPanel">
        <div className="albumHead">
          <h3 id={titleId}>{title}</h3>
          <p aria-live="polite">
            {large && many
              ? c.position(at + 1, photos.length)
              : c.count(photos.length)}
          </p>
          <div className="albumTools">
            {large && many && (
              <button type="button" className="albumTool" onClick={showAll}>
                <LayoutGrid aria-hidden />
                {c.all}
              </button>
            )}
            <button
              type="button"
              className="albumTool"
              aria-label={c.close}
              onClick={() => dialog.current?.close()}
            >
              <X aria-hidden />
            </button>
          </div>
        </div>
        {large ? (
          <AlbumViewer photos={photos} at={at} onMove={setAt} />
        ) : (
          <AlbumGrid photos={photos} at={at} onPick={enlarge} />
        )}
      </div>
    </dialog>
  );
}

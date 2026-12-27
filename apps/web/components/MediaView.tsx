"use client";

import {useEffect, useRef, useState, type ReactNode} from "react";
import {createPortal} from "react-dom";
import styles from "./media-view.module.scss";

type Props = {
  src: string;
  label: string;
  children: ReactNode;
  film?: boolean;
  className?: string;
};

export default function MediaView({src, label, children, film, className}: Props) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open) {
      dialog.current?.showModal();
      dialog.current?.querySelector("button")?.focus();
    }
  }, [open]);

  return (
    <>
      <a
        href={src}
        className={className ?? styles.expand}
        aria-label={`${film ? "Watch" : "Enlarge"} ${label}`}
        aria-haspopup="dialog"
        onClick={event => {
          if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
          event.preventDefault();
          setOpen(true);
        }}
      >
        {children}
      </a>
      {open && createPortal(
        <dialog
          className={styles.viewer}
          ref={dialog}
          aria-label={label}
          onClick={event => {
            if (event.target === event.currentTarget) dialog.current?.close();
          }}
          onClose={() => setOpen(false)}
        >
          <div className={styles.toolbar}>
            <a href={src} target="_blank" rel="noreferrer">
              {film ? "Open video" : "Original size"} ↗
            </a>
            <button type="button" onClick={() => dialog.current?.close()}>Close ×</button>
          </div>
          {film ? (
            <iframe src={src} title={label} allowFullScreen />
          ) : (
            <img src={src} alt={label} />
          )}
        </dialog>,
        document.body
      )}
    </>
  );
}

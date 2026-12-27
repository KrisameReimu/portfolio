"use client";

import {useState} from "react";
import styles from "./editorial.module.scss";

export default function CopyEmailButton({email}: {email: string}) {
  const [status, setStatus] = useState("Copy email");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied email ✓");
      window.setTimeout(() => setStatus("Copy email"), 2000);
    } catch {
      setStatus("Select the address above to copy it");
    }
  };

  return (
    <button
      type="button"
      className={styles.copyButton}
      onClick={handleCopy}
      aria-live="polite"
    >
      {status}
    </button>
  );
}

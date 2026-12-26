"use client";

import {useState} from "react";
import styles from "./editorial.module.scss";

export default function CopyEmailButton({email}: {email: string}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      className={styles.copyButton}
      onClick={handleCopy}
      aria-live="polite"
    >
      {copied ? "Copied email ✓" : "Copy email"}
    </button>
  );
}

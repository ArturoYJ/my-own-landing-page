"use client";

import { useEffect, useState } from "react";
import styles from "./Contact.module.css";

interface CopyEmailButtonProps {
  email: string;
}

export default function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={styles.copyButton}
      aria-label={`Copiar correo electrónico ${email}`}
    >
      <span>{copied ? "Correo copiado" : "Copiar correo"}</span>
      <span aria-live="polite" className={styles.copyStatus}>
        {copied ? "✓" : "⎘"}
      </span>
    </button>
  );
}

"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

interface CopyEmailButtonProps {
  email: string;
  compact?: boolean;
}

export function CopyEmailButton({ email, compact = false }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm font-medium text-[var(--color-text)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-surface-elevated)]"
      aria-label={copied ? "Email copied to clipboard" : `Copy email address ${email}`}
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-[var(--color-success)]" aria-hidden="true" />
          <span>Copied: {email}</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
          <span>{compact ? "Copy Email" : email}</span>
        </>
      )}
    </button>
  );
}

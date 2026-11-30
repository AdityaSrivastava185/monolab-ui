"use client";

import React, { useEffect, useRef, useState } from "react";
import { Copy } from "lucide-react";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/* "Copy page": copies the raw markdown source of the current docs page. */
export default function CopyPageButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    },
    []
  );

  const handleCopy = () => {
    const markCopied = () => {
      setCopied(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopied(false), 2000);
    };

    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(text).then(markCopied);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
      } finally {
        document.body.removeChild(textarea);
      }
      markCopied();
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`flex shrink-0 items-center gap-2 rounded-lg border border-brand-gray-darker px-3 py-1.5 text-sm text-muted transition-colors hover:text-foreground ${FOCUS_RING}`}
    >
      <Copy size={14} />
      {copied ? "Copied ✓" : "Copy page"}
    </button>
  );
}

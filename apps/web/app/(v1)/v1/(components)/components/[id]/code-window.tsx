"use client";

import React, { useEffect, useRef, useState } from "react";
import Button from "@/registry/ui/button";
import type { RegistryEntry, Variant } from "@/registry/registry";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/* Copy button inside the code window: "Copy code" → "Copied ✓" for 2s. */
function CopyCodeButton({ text }: { text: string }) {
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

    const fallback = () => {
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
    };

    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(text).then(markCopied).catch(fallback);
    } else {
      fallback();
      markCopied();
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`rounded-full px-3 py-1 font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-foreground ${FOCUS_RING}`}
    >
      {copied ? "Copied ✓" : "Copy code"}
    </button>
  );
}

/* One variant block: Code/Preview toggle + window + parameters. */
function CodeWindowBlock({
  entry,
  variant,
  index,
  previewIdx,
  onTogglePreview,
}: {
  entry: { title: string };
  variant: Variant;
  index: number;
  previewIdx: number | null;
  onTogglePreview: (index: number | null) => void;
}) {
  const showPreview = previewIdx === index;
  const lines = variant.code.replace(/\n$/, "").split("\n");

  return (
    <section className="my-8">
      <h3 className="text-xl">
        {entry.title} <span className="text-muted">— {variant.name}</span>
      </h3>

      <div className="w-full min-w-0 bg-brand-gray-darker/40 p-2 rounded-2xl mt-4">
        {/* One shared previewIdx state across all variant blocks */}
        <div className="flex flex-row gap-2 my-3">
          <button
            type="button"
            onClick={() => onTogglePreview(null)}
            aria-pressed={!showPreview}
            className={
              !showPreview
                ? `px-4 py-1 bg-brand-gray-darker text-foreground rounded-lg ${FOCUS_RING}`
                : `px-4 py-1 text-muted transition-colors hover:text-foreground ${FOCUS_RING}`
            }
          >
            Code
          </button>
          <button
            type="button"
            onClick={() => onTogglePreview(index)}
            aria-pressed={showPreview}
            className={
              showPreview
                ? `px-4 py-1 bg-brand-gray-darker text-foreground rounded-lg ${FOCUS_RING}`
                : `px-4 py-1 text-muted transition-colors hover:text-foreground ${FOCUS_RING}`
            }
          >
            Preview
          </button>
        </div>

        {showPreview ? (
          /* Live rendered variant from registry/ui/button.tsx */
          <div className="w-full min-w-0 overflow-hidden rounded-xl border border-brand-gray-darker bg-background-secondary flex justify-center py-16">
            <Button
              variant={variant.name.toLowerCase() as "solid" | "outline" | "ghost"}
              size="md"
            >
              Get started
            </Button>
          </div>
        ) : (
          /* Code window with copy button inside its header */
          <div className="w-full min-w-0 overflow-hidden rounded-xl border border-brand-gray-darker bg-background-secondary">
            <div className="flex items-center justify-between gap-4 border-b border-brand-gray-darker px-4 py-2">
              <span className="font-mono text-xs tracking-widest text-foreground">
                button.tsx
              </span>
              <CopyCodeButton text={variant.code} />
            </div>
            <pre className="w-full max-w-full overflow-x-auto p-5 font-mono text-sm leading-relaxed bg-brand-gray-darker/20 text-foreground/80">
              <code>
                {lines.map((line, i) => (
                  <div key={i} className="whitespace-pre">
                    {line}
                  </div>
                ))}
              </code>
            </pre>
          </div>
        )}

        {/* Parameters of this variant */}
        <p className="mt-3 mb-1 px-2 font-mono text-xs uppercase tracking-widest text-muted">
          Parameters
        </p>
        <div className="w-full min-w-0 overflow-x-auto rounded-lg border border-brand-gray-darker bg-surface">
          <table className="w-full min-w-[560px] text-left">
            <thead>
              <tr className="bg-surface-dark">
                {["Prop", "Type", "Default", "Description"].map((heading) => (
                  <th
                    key={heading}
                    className="px-4 py-2.5 font-mono text-xs font-normal uppercase tracking-widest text-muted"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {variant.props.map((prop, i) => (
                <tr
                  key={prop.name}
                  className={i > 0 ? "border-t border-brand-gray-darker" : ""}
                >
                  <td className="px-4 py-3 align-top font-mono text-sm text-brand-orange">
                    {prop.name}
                  </td>
                  <td className="px-4 py-3 align-top font-mono text-sm text-muted">
                    {prop.type}
                  </td>
                  <td className="px-4 py-3 align-top font-mono text-sm text-muted">
                    {prop.default}
                  </td>
                  <td className="px-4 py-3 align-top text-sm text-foreground/80">
                    {prop.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* Client wrapper: one shared previewIdx state syncs every variant block. */
export default function VariantShowcase({
  entry,
}: {
  entry: Pick<RegistryEntry, "title" | "variants">;
}) {
  const [previewIdx, setPreviewIdx] = useState<number | null>(null);

  return (
    <>
      {entry.variants.map((variant, index) => (
        <CodeWindowBlock
          key={variant.name}
          entry={entry}
          variant={variant}
          index={index}
          previewIdx={previewIdx}
          onTogglePreview={setPreviewIdx}
        />
      ))}
    </>
  );
}

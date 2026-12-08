import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import DocsSidebar from "@/components/(utility)/utility/ui/docs-sidebar";
import { source } from "@/lib/source";
import { registry, type RegistryEntry } from "@/registry/registry";
import VariantShowcase from "./code-window";

export function generateStaticParams() {
  return Object.keys(registry).map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const entry = registry[id];
  if (!entry) return {};
  return {
    title: `${entry.title} — MonoLab UI`,
    description: entry.description,
  };
}

function WhenToUseAndFeatures({ entry }: { entry: RegistryEntry }) {
  return (
    <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
      <div>
        <h2 className="scroll-m-20 border-b border-brand-gray-darker pb-2 text-2xl">
          When to use
        </h2>
        <ul className="my-6 ml-6 list-disc space-y-2">
          {entry.whenToUse.map((item) => (
            <li key={item} className="leading-7">
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2 className="scroll-m-20 border-b border-brand-gray-darker pb-2 text-2xl">
          Features
        </h2>
        <ul className="my-6 ml-6 list-disc space-y-2">
          {entry.features.map((item) => (
            <li key={item} className="leading-7">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const entry = registry[id];
  if (!entry) notFound();

  const hasDoc = Boolean(source.getPage(["components", entry.slug]));

  return (
    <div className="flex min-h-screen bg-brand-gray-darker/20">
      <DocsSidebar />
      <main className="flex-1 px-8 pt-6 lg:px-16">
        <div className="pt-[52px]">
          <div className="px-8">
            <div className="max-w-5xl mx-auto">
              {/* Header */}
              <div className="flex flex-col gap-3 pb-8">
                <div className="flex flex-row items-center gap-2">
                  <Link
                    href="/v1/components"
                    className="font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-foreground"
                  >
                    Components
                  </Link>
                  <span className="font-mono text-xs text-muted">/</span>
                  <span className="font-mono text-xs uppercase tracking-widest text-foreground">
                    {entry.title}
                  </span>
                </div>
                <h1 className="text-5xl font-light tracking-tight text-foreground">
                  {entry.title}
                </h1>
                <p className="max-w-2xl text-lg text-foreground/60">
                  {entry.description}
                </p>
                <div className="flex flex-row items-center gap-2 flex-wrap">
                  {entry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-brand-tag-bg px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Link to the Fumadocs documentation page */}
              {hasDoc ? (
                <Link
                  href={`/docs/components/${entry.slug}`}
                  className="inline-flex w-fit items-center gap-2 rounded-full border border-brand-gray-darker bg-surface px-4 py-2 text-sm text-foreground transition-colors hover:bg-surface-dark"
                >
                  Read the full documentation
                </Link>
              ) : null}

              {/* Registry-driven sections */}
              <WhenToUseAndFeatures entry={entry} />

              <VariantShowcase entry={entry} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default page;

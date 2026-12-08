import { ServerCodeBlock } from "fumadocs-ui/components/codeblock.rsc";
import { getComponentEntry, getVariant } from "@/registry";
import { readComponentSource } from "@/lib/component-source";
import PreviewTabs from "./PreviewTabs";

interface ComponentPreviewProps {
  /** Component slug in the registry, e.g. "accordion". */
  name: string;
  /** Variant slug, defaults to the first variant of the component. */
  variant?: string;
}

/**
 * Live preview + copyable source of one registry component variant.
 * Server component: reads the real file at build time, so the code shown
 * and copied is byte-identical to the file the preview renders.
 */
export default async function ComponentPreview({
  name,
  variant,
}: ComponentPreviewProps) {
  const entry = getComponentEntry(name);
  if (!entry) {
    throw new Error(`ComponentPreview: unknown component "${name}"`);
  }

  const variantMeta = variant
    ? getVariant(entry, variant)
    : entry.meta.variants[0];
  if (!variantMeta) {
    throw new Error(
      `ComponentPreview: unknown variant "${variant}" of "${name}"`
    );
  }

  const Preview = entry.previews[variantMeta.slug];
  if (!Preview) {
    throw new Error(
      `ComponentPreview: missing preview for "${name}/${variantMeta.slug}"`
    );
  }

  const source = await readComponentSource(entry.meta.slug, variantMeta.file);

  return (
    <PreviewTabs
      title={variantMeta.file}
      preview={<Preview />}
      code={
        <ServerCodeBlock
          lang="tsx"
          code={source}
          themes={{ light: "github-light", dark: "github-dark" }}
          codeblock={{ title: variantMeta.file, allowCopy: true }}
        />
      }
    />
  );
}

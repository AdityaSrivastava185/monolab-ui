import type { ComponentType } from 'react';

export interface PropRow {
  name: string;
  type: string;
  default: string;
  description: string;
}

export interface VariantMeta {
  /** URL + lookup key, e.g. "basic". Unique inside a component. */
  slug: string;
  /** Display name, e.g. "Basic". */
  name: string;
  /** The standalone file users copy, e.g. "accordion.tsx". Lives in the component folder. */
  file: string;
  description: string;
  props: PropRow[];
}

export interface ComponentMeta {
  /** Matches content/docs/components/<slug>.mdx and the folder in registry/<slug>/. */
  slug: string;
  title: string;
  description: string;
  tags: string[];
  whenToUse: string[];
  features: string[];
  variants: VariantMeta[];
}

/** Live preview components for a component's variants, keyed by variant slug. */
export type PreviewMap = Record<string, ComponentType>;

export interface ComponentRegistryEntry {
  meta: ComponentMeta;
  previews: PreviewMap;
}

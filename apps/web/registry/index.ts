// Registry aggregation point: every component registers its meta + previews here.
// To add a component see registry/README.md.

import type { ComponentRegistryEntry } from "./types";
import { accordionMeta } from "./accordion/meta";
import { accordionPreviews } from "./demos/accordion/previews";
import { alertMeta } from "./alert/meta";
import { alertPreviews } from "./demos/alert/previews";
import { alertDialogMeta } from "./alert-dialog/meta";
import { alertDialogPreviews } from "./demos/alert-dialog/previews";
import { badgeMeta } from "./badge/meta";
import { badgePreviews } from "./demos/badge/previews";
import { buttonMeta } from "./button/meta";
import { buttonPreviews } from "./demos/button/previews";
import { buttonGroupMeta } from "./button-group/meta";
import { buttonGroupPreviews } from "./demos/button-group/previews";

export const componentRegistry: ComponentRegistryEntry[] = [
  {
    meta: accordionMeta,
    previews: accordionPreviews,
  },
  {
    meta: alertMeta,
    previews: alertPreviews,
  },
  {
    meta: alertDialogMeta,
    previews: alertDialogPreviews,
  },
  {
    meta: badgeMeta,
    previews: badgePreviews,
  },
  {
    meta: buttonMeta,
    previews: buttonPreviews,
  },
  {
    meta: buttonGroupMeta,
    previews: buttonGroupPreviews,
  },
];

export function getComponentEntry(slug: string): ComponentRegistryEntry | undefined {
  return componentRegistry.find((entry) => entry.meta.slug === slug);
}

export function getVariant(entry: ComponentRegistryEntry, variantSlug: string) {
  return entry.meta.variants.find((variant) => variant.slug === variantSlug);
}

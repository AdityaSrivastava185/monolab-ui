import type { ComponentType } from "react";

import Introduction from "./introduction.mdx";
import ButtonDoc from "./components/button.mdx";

/* Static map of MDX docs. Keys mirror content/docs paths without the extension:
   - "introduction"        → content/docs/introduction.mdx
   - "components/<slug>"   → content/docs/components/<slug>.mdx
   To document a new component, add its .mdx file and one entry here. */
export const docsMap: Record<string, ComponentType> = {
  introduction: Introduction,
  "components/button": ButtonDoc,
};

export function getComponentDoc(slug: string): ComponentType | undefined {
  return docsMap[`components/${slug}`];
}

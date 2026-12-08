// Server module: indexes the map by variant key. Do NOT add "use client" here —
// the variant components it renders carry their own client boundary when needed.
// If a future demo needs hooks, put that demo in a separate "use client" file and import it.
import { ArrowRight, ArrowUp, GitBranch, Plus } from "lucide-react";

import { Button } from "../../button/button";
import type { PreviewMap } from "../../types";

export const buttonPreviews: PreviewMap = {
  default: function VariantsPreview() {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <Button>Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="link">Link</Button>
      </div>
    );
  },
  sizes: function SizesPreview() {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <Button size="sm">Small</Button>
        <Button size="default">Default</Button>
        <Button size="lg">Large</Button>
        <Button size="icon" aria-label="Add">
          <Plus size={16} />
        </Button>
      </div>
    );
  },
  "with-icon": function WithIconPreview() {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <Button iconStart={<GitBranch size={16} />}>Branch</Button>
        <Button variant="outline" iconEnd={<ArrowRight size={16} />}>
          Continue
        </Button>
      </div>
    );
  },
  loading: function LoadingPreview() {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <Button loading>Saving</Button>
        <Button variant="outline" loading>
          Uploading
        </Button>
      </div>
    );
  },
};

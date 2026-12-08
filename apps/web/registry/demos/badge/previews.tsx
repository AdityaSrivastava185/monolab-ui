// Server module: indexes the map by variant key. Do NOT add "use client" here —
// the variant components it renders carry their own client boundary when needed.
// If a future demo needs hooks, put that demo in a separate "use client" file and import it.
import { BadgeCheck, Bookmark } from "lucide-react";

import { Badge } from "../../badge/badge";
import type { PreviewMap } from "../../types";

export const badgePreviews: PreviewMap = {
  default: function VariantsPreview() {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <Badge>Badge</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="destructive">Destructive</Badge>
        <Badge variant="outline">Outline</Badge>
        <Badge variant="ghost">Ghost</Badge>
      </div>
    );
  },
  "with-icon": function WithIconPreview() {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <Badge iconStart={<BadgeCheck size={12} />}>Verified</Badge>
        <Badge variant="secondary" iconEnd={<Bookmark size={12} />}>
          Bookmark
        </Badge>
      </div>
    );
  },
  "with-spinner": function WithSpinnerPreview() {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <Badge
          variant="secondary"
          iconStart={
            <span className="size-3 animate-spin rounded-full border-2 border-current border-t-transparent" />
          }
        >
          Deleting
        </Badge>
        <Badge
          iconStart={
            <span className="size-3 animate-spin rounded-full border-2 border-current border-t-transparent" />
          }
        >
          Generating
        </Badge>
      </div>
    );
  },
};

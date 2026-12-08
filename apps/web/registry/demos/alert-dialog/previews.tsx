// Server module: indexes the map by variant key. Do NOT add "use client" here —
// the variant components it renders carry their own client boundary when needed.
// If a future demo needs hooks, put that demo in a separate "use client" file and import it.
import { CircleFadingPlus, Trash2 } from "lucide-react";

import { AlertDialog } from "../../alert-dialog/alert-dialog";
import type { PreviewMap } from "../../types";

export const alertDialogPreviews: PreviewMap = {
  basic: function BasicPreview() {
    return <AlertDialog trigger="Show Dialog" />;
  },
  small: function SmallPreview() {
    return (
      <AlertDialog
        trigger="Show Dialog"
        size="sm"
        icon={<CircleFadingPlus size={20} />}
        title="Create workspace?"
        description="A new workspace will be added to your account. You can rename it later."
        actionLabel="Create"
      />
    );
  },
  destructive: function DestructivePreview() {
    return (
      <AlertDialog
        trigger="Delete account"
        variant="destructive"
        icon={<Trash2 size={20} />}
        actionLabel="Delete"
      />
    );
  },
};

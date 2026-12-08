// Server module: indexes the map by variant key. Do NOT add "use client" here —
// the variant components it renders carry their own client boundary when needed.
// If a future demo needs hooks, put that demo in a separate "use client" file and import it.
import { Info } from "lucide-react";

import { Alert } from "../../alert/alert";
import type { PreviewMap } from "../../types";

export const alertPreviews: PreviewMap = {
  default: function DefaultPreview() {
    return (
      <div className="flex w-full max-w-xl flex-col gap-3">
        <Alert />
        <Alert
          icon={<Info size={16} />}
          title="New feature available"
          description="We've added dark mode support. You can enable it in your account settings."
        />
      </div>
    );
  },
  destructive: function DestructivePreview() {
    return (
      <Alert
        className="max-w-xl"
        variant="destructive"
        title="Payment failed"
        description="Your payment could not be processed. Please check your payment method and try again."
      />
    );
  },
};

// Server module: indexes the map by variant key. Do NOT add "use client" here —
// the variant components it renders carry their own client boundary. If a future
// demo needs hooks, put that demo in a separate "use client" file and import it.
import Accordion from "../../accordion/accordion";
import AccordionMultiple from "../../accordion/accordion-multiple";
import type { PreviewMap } from "../../types";

export const accordionPreviews: PreviewMap = {
  basic: function BasicPreview() {
    return <Accordion className="max-w-xl" />;
  },
  multiple: function MultiplePreview() {
    return <AccordionMultiple className="max-w-xl" />;
  },
};

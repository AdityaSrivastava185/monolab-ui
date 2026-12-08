// Server module: indexes the map by variant key. Do NOT add "use client" here —
// the variant components it renders carry their own client boundary when needed.
// If a future demo needs hooks, put that demo in a separate "use client" file and import it.
import { Minus, Plus, Search } from "lucide-react";

import { Button } from "../../button/button";
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "../../button-group/button-group";
import type { PreviewMap } from "../../types";

export const buttonGroupPreviews: PreviewMap = {
  basic: function BasicPreview() {
    return (
      <ButtonGroup aria-label="Pagination">
        <Button variant="outline">Previous</Button>
        <Button variant="outline">Next</Button>
      </ButtonGroup>
    );
  },
  orientation: function OrientationPreview() {
    return (
      <ButtonGroup orientation="vertical" aria-label="Zoom">
        <Button variant="outline" size="icon" aria-label="Zoom in">
          <Plus size={16} />
        </Button>
        <Button variant="outline" size="icon" aria-label="Zoom out">
          <Minus size={16} />
        </Button>
      </ButtonGroup>
    );
  },
  separator: function SeparatorPreview() {
    return (
      <ButtonGroup aria-label="Actions">
        <Button>Create</Button>
        <ButtonGroupSeparator />
        <Button variant="secondary">Save draft</Button>
        <ButtonGroupSeparator />
        <Button variant="outline" size="icon" aria-label="Search">
          <Search size={16} />
        </Button>
      </ButtonGroup>
    );
  },
  text: function TextPreview() {
    return (
      <ButtonGroup aria-label="Notify">
        <ButtonGroupText>Email alerts</ButtonGroupText>
        <Button variant="outline">Enable</Button>
      </ButtonGroup>
    );
  },
};

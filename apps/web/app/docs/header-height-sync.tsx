'use client';

import { useEffect } from 'react';

/**
 * Fumadocs positions the sticky sidebar and TOC with
 * `top: var(--fd-docs-row-1)`, which is derived from
 * `var(--fd-banner-height, 0px)`. Our docs layout renders its own sticky
 * header outside of `DocsLayout`, so without this sync the sidebar and TOC
 * stick at `top: 0` and slide underneath the header while scrolling.
 *
 * This component measures the header and keeps `--fd-banner-height` set on
 * the docs root so the offsets stay correct at every breakpoint and after
 * any future header height change.
 */
export default function HeaderHeightSync({ headerId }: { headerId: string }) {
  useEffect(() => {
    const header = document.getElementById(headerId);
    const root = header?.parentElement;
    if (!header || !root) return;

    const apply = () => {
      root.style.setProperty('--fd-banner-height', `${header.offsetHeight}px`);
    };

    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(header);

    return () => {
      observer.disconnect();
      root.style.removeProperty('--fd-banner-height');
    };
  }, [headerId]);

  return null;
}

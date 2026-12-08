# Component Registry

Every MonoLab UI component is a **standalone single-file TSX component**:
pure HTML + Tailwind + TypeScript, hardcoded colors, props interface inline,
no sub-component imports. The file a user copies is the file we render.

## Structure

```
registry/
├── <component>/
│   ├── <component>.tsx              # variant: complete standalone file (copy unit)
│   ├── <component>-<variant>.tsx    # one file per variant, same rules
│   └── meta.ts                      # variant → file map, props, docs metadata
├── demos/
│   └── <component>/previews.tsx     # server module rendering each variant live
├── index.ts                         # aggregation point (one entry per component)
└── types.ts                         # shared contracts (ComponentMeta, PropRow, ...)
```

## To add a component

1. **Variant files** — `registry/<name>/<name>.tsx` (+ one file per extra
   variant). Rules: add `"use client"` only when the file uses state or
   effects, only `react` / `lucide-react`
   imports, hardcoded colors, `displayName` set, built-in default content so
   the file works when pasted with zero props.
2. **`meta.ts`** — `ComponentMeta`: slug, title, description, tags,
   whenToUse, features, and one `VariantMeta` per file (slug, name, file,
   description, props table).
3. **`demos/<name>/previews.tsx`** — server module (no `"use client"`!)
   exporting a `PreviewMap` keyed by variant slug, rendering each variant.
   If a demo itself needs hooks, put it in a separate `"use client"` file and
   import it here.
4. **`index.ts`** — import the meta + preview map, add one entry to
   `componentRegistry`.
5. **Docs page** — `content/docs/components/<name>.mdx` using the embeds:
   `<ComponentPreview name="<name>" />`, `<ComponentPreview name="<name>"
   variant="<variant>" />`, `<PropsTable name="<name>" />`. Then link it from
   `content/docs/Components.mdx`.

The docs page reads variant source straight from the files at build time
(`lib/component-source.ts`), so the code shown and copied is always
byte-identical to what renders in the preview.

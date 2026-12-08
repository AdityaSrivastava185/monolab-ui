import { cache } from "react";
import { readFile } from "fs/promises";
import path from "path";

/**
 * Reads the raw source of a registry component file at build time.
 * Docs pages are statically generated, so this runs during prerender only —
 * the copied code is always byte-identical to the file on disk.
 * Server-only: do not import from client components.
 */
export const readComponentSource = cache(
  async (componentSlug: string, file: string): Promise<string> => {
    const filePath = path.join(process.cwd(), "registry", componentSlug, file);
    return readFile(filePath, "utf8");
  }
);

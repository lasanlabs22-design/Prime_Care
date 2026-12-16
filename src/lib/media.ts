import { existsSync } from "node:fs";
import { join } from "node:path";

/**
 * Optional picture in public/images/generated/. Returns its path, or null when the file
 * has not been supplied yet, so a section can stay hidden until it is.
 */
export function slot(name: string): string | null {
  for (const ext of ["webp", "png", "jpg", "jpeg"]) {
    const rel = `/images/generated/${name}.${ext}`;
    if (existsSync(join(process.cwd(), "public", rel))) return rel;
  }
  return null;
}

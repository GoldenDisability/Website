import type { ReactNode } from "react";

/**
 * Marks an interactive component for the shareable design preview
 * (scripts/build-preview.cjs), which re-mounts the real component there.
 * On the live site this is a layout-neutral wrapper and does nothing.
 */
export function Island({ name, props, children }: { name: string; props?: Record<string, unknown>; children: ReactNode }) {
  return (
    <div data-island={name} data-props={props ? JSON.stringify(props) : undefined} style={{ display: "contents" }}>
      {children}
    </div>
  );
}

import type { ReactNode } from "react";

/** Glass marks the things people interact with. Use solid surfaces everywhere else. */
export function GlassPanel({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={`rounded-panel border glass shadow-glass ${className}`}>{children}</div>;
}

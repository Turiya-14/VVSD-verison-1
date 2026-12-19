"use client";

import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { track } from "@/lib/analytics";

/** Link to a live demo invite that records demo_open. */
export function DemoLink({
  slug,
  location,
  className,
  children,
}: {
  slug: string;
  location: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={`/demo/${slug}`} className={className} onClick={() => track("demo_open", { template: slug, location })}>
      {children}
    </Link>
  );
}

"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";

import {
  ADMIN_PREFERENCES_STORAGE_KEY,
  applyPreferencesToDocument,
  normalizePreferencesClient,
} from "@/lib/preferences";

/**
 * Keeps the administrator's appearance preferences active across every admin
 * route. The pathname dependency is intentional: Next.js may preserve the
 * shared layout while replacing route content, so a mount-only effect is not
 * sufficient when a route subtree reinitializes document-level styling.
 */
export default function AdminThemeBoot({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(ADMIN_PREFERENCES_STORAGE_KEY);
      const prefs = raw
        ? normalizePreferencesClient(JSON.parse(raw) as Partial<Parameters<typeof normalizePreferencesClient>[0]>)
        : null;
      if (prefs) {
        const systemIsDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
        applyPreferencesToDocument(prefs, systemIsDark);
      }
    } catch {
      /* Ignore storage restrictions and malformed cached preferences. */
    }
  }, [pathname]);

  return <>{children}</>;
}

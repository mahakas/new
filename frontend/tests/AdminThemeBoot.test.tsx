import { cleanup, render, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import AdminThemeBoot from "@/components/admin/AdminThemeBoot";
import {
  ADMIN_PREFERENCES_STORAGE_KEY,
  DEFAULT_PREFERENCES,
} from "@/lib/preferences";
import type { UserPreferences } from "@/lib/types";

const routeState = vi.hoisted(() => ({ pathname: "/admin/providers" }));

vi.mock("next/navigation", () => ({
  usePathname: () => routeState.pathname,
}));

function cacheTheme(colorMode: "light" | "dark") {
  const preferences = {
    ...DEFAULT_PREFERENCES,
    appearance: {
      ...DEFAULT_PREFERENCES.appearance,
      color_mode: colorMode,
    },
  } satisfies UserPreferences;
  window.localStorage.setItem(ADMIN_PREFERENCES_STORAGE_KEY, JSON.stringify(preferences));
}

describe("AdminThemeBoot", () => {
  beforeEach(() => {
    window.localStorage.clear();
    routeState.pathname = "/admin/providers";
  });

  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it("reapplies the cached admin theme when navigation changes the route", async () => {
    cacheTheme("dark");
    const view = render(<AdminThemeBoot><div>admin content</div></AdminThemeBoot>);

    await waitFor(() => {
      expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    });

    cacheTheme("light");
    routeState.pathname = "/admin/roles";
    view.rerender(<AdminThemeBoot><div>admin content</div></AdminThemeBoot>);

    await waitFor(() => {
      expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    });
  });
});

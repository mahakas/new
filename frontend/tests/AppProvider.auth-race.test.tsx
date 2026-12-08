import { act, cleanup, render, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import AppProvider, { useAppContext } from "@/components/AppProvider";
import type { StudentUser } from "@/lib/types";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: vi.fn(), push: vi.fn(), refresh: vi.fn() }),
  usePathname: () => "/app",
  useSearchParams: () => new URLSearchParams(),
}));

type ContextValue = ReturnType<typeof useAppContext>;
let latestContext: ContextValue | null = null;

function ContextProbe() {
  latestContext = useAppContext();
  return null;
}

describe("AppProvider auth session ordering", () => {
  beforeEach(() => {
    latestContext = null;
    window.sessionStorage.clear();
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it("does not let a stale /auth/me response overwrite a newly established session", async () => {
    let resolveMe: (response: Response) => void = () => {};
    const pendingMe = new Promise<Response>((resolve) => {
      resolveMe = resolve;
    });
    const fetchMock = vi.fn().mockReturnValue(pendingMe);
    vi.stubGlobal("fetch", fetchMock);

    render(
      <AppProvider>
        <ContextProbe />
      </AppProvider>
    );

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        "/api/v1/auth/me",
        expect.objectContaining({ cache: "no-store", credentials: "same-origin" })
      );
    });

    const newUser = { id: "new-user", role: "student" } as StudentUser;
    const staleUser = { id: "stale-user", role: "student" } as StudentUser;

    act(() => {
      latestContext?.setAuthSession("new-session-token", newUser);
    });

    await act(async () => {
      resolveMe(
        new Response(
          JSON.stringify({ authenticated: true, user: staleUser, csrf_token: "stale-csrf-token" }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        )
      );
      await pendingMe;
    });

    await waitFor(() => {
      expect(latestContext?.user?.id).toBe("new-user");
      expect(latestContext?.token).toBe("new-session-token");
    });
  });
});

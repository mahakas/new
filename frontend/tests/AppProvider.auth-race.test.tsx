import { act, cleanup, render, waitFor } from "@testing-library/react";
import { useEffect } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import AppProvider, { useAppContext } from "@/components/AppProvider";
import type { StudentUser } from "@/lib/types";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: vi.fn(), push: vi.fn(), refresh: vi.fn() }),
  usePathname: () => "/app",
  useSearchParams: () => new URLSearchParams(),
}));

type ContextValue = ReturnType<typeof useAppContext>;
function ContextProbe({ onReady }: { onReady: (context: ContextValue) => void }) {
  const context = useAppContext();
  useEffect(() => onReady(context), [context, onReady]);
  return null;
}

describe("AppProvider auth session ordering", () => {
  beforeEach(() => {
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

    const contexts: ContextValue[] = [];
    const onReady = vi.fn((context: ContextValue) => {
      contexts.push(context);
    });

    render(
      <AppProvider>
        <ContextProbe onReady={onReady} />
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
      contexts[contexts.length - 1]?.setAuthSession("new-session-token", newUser);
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
      expect(contexts[contexts.length - 1]?.user?.id).toBe("new-user");
      expect(contexts[contexts.length - 1]?.token).toBe("new-session-token");
    });
  });
});

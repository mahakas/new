import fsp from "node:fs/promises";
import { test, expect, type BrowserContext, type Page } from "@playwright/test";

/**
 * Visual QA — real browser screenshots (light/dark, desktop/mobile) for the
 * UI unification directive. Runs against a seeded stack (backend + frontend)
 * with QA fixture accounts from backend/scripts/seed_preview_db.py.
 *
 * Theme application is the app's own path:
 *  - student: the real quick-toggle button (persists via token-auth PUT),
 *  - admin:   the real quick-chip (persists via the login-issued admin token),
 *  - parent/teacher: the account preferences API exactly as the appearance
 *    settings page saves it (those portals expose no quick toggle).
 *
 * Soft assertions: layout problems never stop the run — they are recorded and
 * screenshots continue (per the audit directive). Each page also records the
 * final URL, title, a text snippet, and any page/console errors so a crashed
 * or replaced document is identifiable in diagnostics.jsonl.
 */

const SHOTS = process.env.QA_SHOT_DIR ?? "screenshots";
const STUDENT_PHONE = process.env.QA_STUDENT_PHONE ?? "09120000002";
const STUDENT_PASSWORD = process.env.QA_STUDENT_PASSWORD ?? "QaVisualPass1";
const TEACHER_PHONE = process.env.QA_TEACHER_PHONE ?? "09120000003";
const TEACHER_PASSWORD = process.env.QA_TEACHER_PASSWORD ?? "QaTeacherPass1";
const PARENT_PHONE = process.env.QA_PARENT_PHONE ?? "09120000004";
const PARENT_PASSWORD = process.env.QA_PARENT_PASSWORD ?? "QaGuardianPass1";
const ADMIN_USERNAME = process.env.QA_ADMIN_USERNAME ?? "admin";
const ADMIN_PASSWORD = process.env.QA_ADMIN_PASSWORD ?? "QaAdminPass1";

const PREFS_KEY = "darsyar_preferences_cache_v1";
const ADMIN_PREFS_KEY = "darsyar_admin_preferences_cache_v1";
const ADMIN_TOKEN_KEY = "iran_tutor_admin_token";
const USER_TOKEN_KEY = "iran_tutor_user_token";

const VIEWPORTS: Record<string, { width: number; height: number }> = {
  desktop: { width: 1280, height: 900 },
  tablet: { width: 768, height: 1024 },
  mobile: { width: 390, height: 844 },
  smallMobile: { width: 320, height: 740 },
};

type Role = "student" | "admin" | "parent" | "teacher";

const STUDENT_ROUTES: Array<[string, string]> = [
  ["app-dashboard", "/app"],
  ["app-teacher", "/app/teacher"],
  ["app-study", "/app/study/1"],
  ["app-flashcards", "/app/flashcards"],
  ["app-exams", "/app/exams"],
  ["app-deep-solve", "/app/deep-solve"],
  ["app-mistakes", "/app/mistakes"],
  ["app-mastery", "/app/mastery"],
  ["app-notebook", "/app/notebook"],
  ["app-living-book", "/app/living-book"],
  ["app-podcast", "/app/podcast"],
  ["app-progress", "/app/progress"],
  ["app-analytics", "/app/analytics"],
  ["app-planner", "/app/planner"],
  ["app-classes", "/app/classes"],
  ["app-notifications", "/app/notifications"],
  ["app-parent", "/app/parent"],
  ["app-parent-school", "/app/parent/school"],
  ["app-account-profile", "/app/account/profile"],
  ["app-account-appearance", "/app/account/settings/appearance"],
  ["app-account-billing", "/app/account/billing"],
  ["app-account-usage", "/app/account/usage"],
  ["app-account-help", "/app/account/help"],
  ["app-account-upgrade", "/app/account/upgrade"],
  ["app-account-settings", "/app/account/settings"],
  ["app-settings-general", "/app/account/settings/general"],
  ["app-settings-notifications", "/app/account/settings/notifications"],
  ["app-settings-privacy", "/app/account/settings/privacy"],
  ["app-settings-recycle-bin", "/app/account/settings/recycle-bin"],
  ["app-settings-storage", "/app/account/settings/storage"],
];

const PARENT_ROUTES: Array<[string, string]> = [
  ["parent-home", "/app/parent"],
  ["parent-school", "/app/parent/school"],
  ["parent-notifications", "/app/notifications"],
];

const TEACHER_ROUTES: Array<[string, string]> = [
  ["teacher-home", "/app/teacher"],
  ["teacher-classes", "/app/classes"],
  ["teacher-notifications", "/app/notifications"],
];

const ADMIN_ROUTES: Array<[string, string]> = [
  ["admin-overview", "/admin"],
  ["admin-observability-tab", "/admin?tab=observability"],
  ["admin-appearance", "/admin?tab=appearance"],
  ["admin-integrations", "/admin?tab=integrations"],
  ["admin-providers-tab", "/admin?tab=providers"],
  ["admin-capabilities", "/admin?tab=capabilities"],
  ["admin-widgets", "/admin?tab=widgets"],
  ["admin-agents", "/admin?tab=agents"],
  ["admin-skills", "/admin?tab=skills"],
  ["admin-flashcards", "/admin?tab=flashcards"],
  ["admin-exams", "/admin?tab=exams"],
  ["admin-deep-learning", "/admin?tab=deep_learning"],
  ["admin-rich-study", "/admin?tab=rich_study"],
  ["admin-books", "/admin?tab=books"],
  ["admin-kb", "/admin?tab=kb"],
  ["admin-rag", "/admin?tab=rag"],
  ["admin-verification-tab", "/admin?tab=verification"],
  ["admin-podcasts", "/admin?tab=podcasts"],
  ["admin-users", "/admin?tab=users"],
  ["admin-classrooms", "/admin?tab=classrooms"],
  ["admin-parent-school-tab", "/admin?tab=parent_school"],
  ["admin-plans", "/admin?tab=plans"],
  ["admin-credits", "/admin?tab=credits"],
  ["admin-sms", "/admin?tab=sms"],
  ["admin-roles-tab", "/admin?tab=roles"],
  ["admin-feedback", "/admin?tab=feedback"],
  ["admin-education", "/admin/education"],
  ["admin-education-archive", "/admin/education/archive"],
  ["admin-education-audiences", "/admin/education/audiences"],
  ["admin-education-branches", "/admin/education/branches"],
  ["admin-education-cycles", "/admin/education/cycles"],
  ["admin-education-editions", "/admin/education/editions"],
  ["admin-education-grades", "/admin/education/grades"],
  ["admin-education-grounds", "/admin/education/grounds"],
  ["admin-education-links", "/admin/education/links"],
  ["admin-education-programs", "/admin/education/programs"],
  ["admin-education-special", "/admin/education/special"],
  ["admin-education-subjects", "/admin/education/subjects"],
  ["admin-education-textbooks", "/admin/education/textbooks"],
  ["admin-education-validity", "/admin/education/validity"],
  ["admin-education-verification", "/admin/education/verification"],
  ["admin-education-years", "/admin/education/years"],
  ["admin-roles", "/admin/roles"],
  ["admin-providers", "/admin/providers"],
  ["admin-observability", "/admin/observability"],
  ["admin-parent-school", "/admin/parent-school"],
];

function userAuthHeaders(token: string): Record<string, string> {
  return { Authorization: `Bearer ${token}`, "X-User-Token": token };
}

async function loginUser(
  context: BrowserContext,
  phone: string,
  password: string,
  label: string
): Promise<string> {
  const res = await context.request.post("/api/v1/auth/login", {
    data: { phone_number: phone, password },
  });
  expect(res.ok(), `${label} login: ${res.status()}`).toBeTruthy();
  const body = (await res.json()) as { token?: string };
  const token = typeof body.token === "string" ? body.token : "";
  expect.soft(token.length, `${label} session token present`).toBeGreaterThan(0);
  await context.addInitScript(
    ({ key, value }) => {
      try {
        window.sessionStorage.setItem(key, value);
      } catch {
        /* ignore */
      }
    },
    { key: USER_TOKEN_KEY, value: token }
  );
  return token;
}

async function loginAdmin(context: BrowserContext): Promise<string> {
  const res = await context.request.post("/api/v1/admin/auth/login", {
    data: { username: ADMIN_USERNAME, password: ADMIN_PASSWORD },
  });
  expect(res.ok(), `admin login: ${res.status()}`).toBeTruthy();
  const body = (await res.json()) as { token?: string };
  const token = typeof body.token === "string" ? body.token : "";
  expect.soft(token.length, "admin token present").toBeGreaterThan(0);
  await context.addInitScript(
    ({ key, value }) => {
      try {
        window.sessionStorage.setItem(key, value);
      } catch {
        /* ignore */
      }
    },
    { key: ADMIN_TOKEN_KEY, value: token }
  );
  return token;
}

async function findAdminUserId(context: BrowserContext, token: string): Promise<string | null> {
  const res = await context.request.get("/api/v1/admin/users?page=1&page_size=1", {
    headers: { Authorization: `Bearer ${token}`, "X-Admin-Token": token },
  });
  expect.soft(res.ok(), `admin user fixture lookup: ${res.status()}`).toBeTruthy();
  if (!res.ok()) return null;
  const payload = (await res.json()) as { users?: Array<{ id?: string }> };
  return typeof payload.users?.[0]?.id === "string" ? payload.users[0].id : null;
}

/**
 * Theme via the account preferences API with token auth (CSRF-exempt) — the
 * exact save path the appearance settings page uses. Also warms the client
 * cache so the first paint matches.
 */
async function setUserTheme(context: BrowserContext, token: string, theme: "light" | "dark"): Promise<void> {
  let prefs: Record<string, unknown> = { appearance: { color_mode: theme } };
  try {
    const curRes = await context.request.get("/api/v1/account/preferences", {
      headers: userAuthHeaders(token),
    });
    const current = (await curRes.json()) as { preferences?: Record<string, unknown> };
    const raw = current?.preferences ?? {};
    prefs = {
      ...raw,
      appearance: {
        ...((raw.appearance ?? {}) as Record<string, unknown>),
        color_mode: theme,
      },
    };
  } catch {
    /* best effort */
  }
  const csrfRes = await context.request.get("/api/v1/auth/csrf", { headers: userAuthHeaders(token) });
  const csrf = ((await csrfRes.json().catch(() => ({}))) as { csrf_token?: string }).csrf_token ?? "";
  const res = await context.request.put("/api/v1/account/preferences", {
    headers: {
      ...userAuthHeaders(token),
      "X-CSRF-Token": csrf,
      "Content-Type": "application/json",
    },
    data: prefs,
  });
  expect.soft(res.ok(), `preferences PUT (${theme}) → ${res.status()}`).toBeTruthy();
  await context.addInitScript(
    ({ key, value }) => {
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
      } catch {
        /* ignore */
      }
    },
    { key: PREFS_KEY, value: prefs }
  );
}

/**
 * Switch theme through the app's own quick control (student toggle / admin
 * chip) and verify the resulting document data-theme afterwards.
 */
async function setThemeViaUi(page: Page, theme: "light" | "dark", role: "student" | "admin"): Promise<void> {
  for (let i = 0; i < 4; i++) {
    const mode = await page.evaluate(() => document.documentElement.getAttribute("data-theme"));
    if (mode === theme) return;
    const btn =
      role === "student"
        ? page.locator("button.theme-toggle").first()
        : page.locator('button[aria-label="تغییر سریع حالت رنگ"]').first();
    try {
      await btn.click({ timeout: 3000 });
    } catch {
      // Page without the theme control (immersive/standalone view) — record the
      // mismatch through the soft assertion below and continue the sweep.
      break;
    }
    await page.waitForTimeout(450);
  }
  const applied = await page.evaluate(() => document.documentElement.getAttribute("data-theme"));
  expect.soft(applied, `theme applied via UI (${role}/${theme})`).toBe(theme);
}

async function captureRoutes(
  page: Page,
  routes: Array<[string, string]>,
  tag: string,
  role: Role,
  theme: "light" | "dark"
): Promise<void> {
  const pageErrors: string[] = [];
  const failedResponses: string[] = [];
  const failedRequests: string[] = [];
  page.on("pageerror", (err) => pageErrors.push(`pageerror: ${String(err).slice(0, 200)}`));
  page.on("console", (msg) => {
    if (msg.type() === "error") pageErrors.push(`console: ${msg.text().slice(0, 160)}`);
  });
  page.on("response", (response) => {
    if (response.status() >= 400) {
      failedResponses.push(`${response.status()} ${response.url()}`.slice(0, 260));
    }
  });
  page.on("requestfailed", (request) => {
    failedRequests.push(`${request.method()} ${request.url()} ${request.failure()?.errorText ?? ""}`.slice(0, 260));
  });

  let first = true;
  for (const [name, path] of routes) {
    await test.step(`shot ${tag}__${name}`, async () => {
      let gotoError: string | null = null;
      try {
        await page.goto(path, { waitUntil: "domcontentloaded" });
        await page.waitForLoadState("networkidle").catch(() => undefined);
      } catch (err) {
        gotoError = String(err).slice(0, 200);
      }
      await page.waitForTimeout(500);
      let themeReapplied = false;
      if (first) {
        first = false;
        if (role === "student" || role === "admin") {
          await setThemeViaUi(page, theme, role);
        }
        await page.waitForTimeout(350);
      } else if (role === "student" || role === "admin") {
        const mode = await page.evaluate(() => document.documentElement.getAttribute("data-theme"));
        if (mode !== theme) {
          // Recover the remaining sweep so later screenshots retain the target
          // theme, but keep the drift visible as a regression in diagnostics.
          themeReapplied = true;
          await setThemeViaUi(page, theme, role);
          await page.waitForTimeout(350);
        }
      }
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect.soft(overflow, `${tag}__${name} horizontal overflow (px)`).toBeLessThanOrEqual(2);
      const bodyHeight = await page.evaluate(() => document.body.scrollHeight);
      expect.soft(bodyHeight, `${tag}__${name} body height`).toBeGreaterThan(120);
      const diag = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const wide = Array.from(document.querySelectorAll("body *"))
          .filter((el) => {
            if (el.closest(".account-top-nav, .admin-side-nav, .sidebar, .admin-tabs")) return false;
            return el.getBoundingClientRect().right > vw + 2 || el.getBoundingClientRect().left < -2;
          })
          .slice(0, 3)
          .map((el) => {
            const cls = typeof el.className === "string" ? el.className : "";
            return `${el.tagName.toLowerCase()}.${cls.split(" ").filter(Boolean).slice(0, 2).join(".")}`;
          });
        const isVisible = (el: Element) => {
          const style = getComputedStyle(el);
          const rect = el.getBoundingClientRect();
          return style.display !== "none" && style.visibility !== "hidden" && rect.width > 0 && rect.height > 0;
        };
        const buttons = Array.from(document.querySelectorAll("button")).filter(isVisible);
        const unnamedButtons = buttons
          .filter((button) => {
            const labelledBy = (button.getAttribute("aria-labelledby") ?? "")
              .split(/\\s+/)
              .map((id) => document.getElementById(id)?.textContent?.trim() ?? "")
              .filter(Boolean)
              .join(" ");
            const svgTitle = button.querySelector("svg title")?.textContent?.trim() ?? "";
            return !(
              button.getAttribute("aria-label")?.trim() ||
              button.getAttribute("title")?.trim() ||
              button.innerText?.trim() ||
              labelledBy ||
              svgTitle
            );
          })
          .slice(0, 10)
          .map((button) => {
            const cls = typeof button.className === "string" ? button.className : "";
            return `button.${cls.split(" ").filter(Boolean).slice(0, 2).join(".")}`;
          });
        const undersizedButtons = buttons
          .filter((button) => {
            if (button.getAttribute("aria-hidden") === "true") return false;
            const rect = button.getBoundingClientRect();
            return rect.width < 24 || rect.height < 24;
          })
          .slice(0, 10)
          .map((button) => {
            const rect = button.getBoundingClientRect();
            const cls = typeof button.className === "string" ? button.className : "";
            return `button.${cls.split(" ").filter(Boolean).slice(0, 2).join(".")} ${Math.round(rect.width)}x${Math.round(rect.height)}`;
          });
        const cacheRaw =
          window.localStorage.getItem("darsyar_admin_preferences_cache_v1") ??
          window.localStorage.getItem("darsyar_preferences_cache_v1");
        let cacheTheme = null;
        try {
          cacheTheme = JSON.parse(cacheRaw ?? "null")?.appearance?.color_mode ?? null;
        } catch {
          cacheTheme = null;
        }
        return {
          dataTheme: document.documentElement.getAttribute("data-theme"),
          bodyBg: getComputedStyle(document.body).backgroundColor,
          bodyColor: getComputedStyle(document.body).color,
          brandAccent: getComputedStyle(document.documentElement).getPropertyValue("--teal").trim().toLowerCase(),
          canvasToken: getComputedStyle(document.documentElement).getPropertyValue("--canvas").trim().toLowerCase(),
          cacheTheme,
          unnamedButtons,
          undersizedButtons,
          url: location.href.slice(0, 120),
          title: document.title.slice(0, 60),
          text: (document.body?.innerText ?? "").replace(/\s+/g, " ").slice(0, 90),
          wide,
        };
      });
      const serverErrors = failedResponses.filter((item) => /^5\d\d\s/.test(item));
      expect.soft(serverErrors, `${tag}__${name} server errors`).toEqual([]);

      expect.soft(themeReapplied, `${tag}__${name} theme must persist across route changes`).toBe(false);
      expect.soft(diag.unnamedButtons, `${tag}__${name} buttons must have accessible names`).toEqual([]);

      const expectedAccent = theme === "light" ? "#4f46e5" : "#a5b4fc";
      const expectedCanvas = theme === "light" ? "#f5f6fc" : "#11152a";
      expect.soft(diag.brandAccent, `${tag}__${name} default brand accent`).toBe(expectedAccent);
      expect.soft(diag.canvasToken, `${tag}__${name} default canvas token`).toBe(expectedCanvas);
      await fsp.appendFile(
        `${SHOTS}/diagnostics.jsonl`,
        JSON.stringify({
          shot: `${tag}__${name}`,
          overflow,
          bodyHeight,
          themeReapplied,
          gotoError,
          pageErrors: pageErrors.splice(0),
          failedResponses: failedResponses.splice(0),
          failedRequests: failedRequests.splice(0),
          ...diag,
        }) + "\n",
        "utf8"
      );
      await page.screenshot({ path: `${SHOTS}/${tag}__${name}.jpg`, type: "jpeg", quality: 88, fullPage: true });
    });
  }
}

test.describe("landing", () => {
  for (const [vpName, vp] of Object.entries(VIEWPORTS)) {
    test(`public landing ${vpName}`, async ({ page }) => {
      await page.setViewportSize(vp);
      await page.goto("/", { waitUntil: "domcontentloaded" });
      await page.waitForLoadState("networkidle").catch(() => undefined);
      await page.waitForTimeout(600);
      await page.screenshot({ path: `${SHOTS}/landing__${vpName}__landing.jpg`, type: "jpeg", quality: 88, fullPage: true });
    });
  }
});

for (const theme of ["light", "dark"] as const) {
  for (const [vpName, vp] of Object.entries(VIEWPORTS)) {
    test.describe(`student ${theme} ${vpName}`, () => {
      test(`capture student routes`, async ({ context, page }) => {
        test.setTimeout(300_000);
        await page.setViewportSize(vp);
        await loginUser(context, STUDENT_PHONE, STUDENT_PASSWORD, "student");
        await captureRoutes(page, STUDENT_ROUTES, `${theme}__${vpName}`, "student", theme);
      });
    });

    test.describe(`admin ${theme} ${vpName}`, () => {
      test(`capture admin routes`, async ({ context, page }) => {
        test.setTimeout(300_000);
        await page.setViewportSize(vp);
        const token = await loginAdmin(context);
        const userId = await findAdminUserId(context, token);
        expect.soft(userId, "admin detail route fixture").toBeTruthy();
        const routes: Array<[string, string]> = userId
          ? [...ADMIN_ROUTES, ["admin-user-detail", `/admin/users/${encodeURIComponent(userId)}`]]
          : ADMIN_ROUTES;
        await captureRoutes(page, routes, `${theme}__${vpName}`, "admin", theme);
      });
    });

    test.describe(`parent ${theme} ${vpName}`, () => {
      test(`capture parent routes`, async ({ context, page }) => {
        test.setTimeout(180_000);
        await page.setViewportSize(vp);
        const token = await loginUser(context, PARENT_PHONE, PARENT_PASSWORD, "parent");
        await setUserTheme(context, token, theme);
        await captureRoutes(page, PARENT_ROUTES, `${theme}__${vpName}`, "parent", theme);
      });
    });

    test.describe(`teacher ${theme} ${vpName}`, () => {
      test(`capture teacher routes`, async ({ context, page }) => {
        test.setTimeout(180_000);
        await page.setViewportSize(vp);
        const token = await loginUser(context, TEACHER_PHONE, TEACHER_PASSWORD, "teacher");
        await setUserTheme(context, token, theme);
        await captureRoutes(page, TEACHER_ROUTES, `${theme}__${vpName}`, "teacher", theme);
      });
    });
  }
}

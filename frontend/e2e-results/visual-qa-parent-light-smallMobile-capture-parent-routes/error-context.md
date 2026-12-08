# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: visual-qa.spec.ts >> parent light smallMobile >> capture parent routes
- Location: e2e/visual-qa.spec.ts:471:7

# Error details

```
Error: light__smallMobile__parent-school horizontal overflow (px)

expect(received).toBeLessThanOrEqual(expected)

Expected: <= 2
Received:    4
```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - generic [ref=f2e2]:
    - banner [ref=f2e3]:
      - generic [ref=f2e4]:
        - link "بازگشت به کلاس درس" [ref=f2e6] [cursor=pointer]:
          - /url: /app
        - navigation "حساب کاربری" [ref=f2e10]:
          - link "ارتقای پلن" [ref=f2e11] [cursor=pointer]:
            - /url: /app/account/upgrade
          - link "صورتحساب" [ref=f2e14] [cursor=pointer]:
            - /url: /app/account/billing
          - link "مصرف AI" [ref=f2e20] [cursor=pointer]:
            - /url: /app/account/usage
          - link "پروفایل" [ref=f2e23] [cursor=pointer]:
            - /url: /app/account/profile
          - link "تنظیمات" [ref=f2e27] [cursor=pointer]:
            - /url: /app/account/settings/general
          - link "کمک" [ref=f2e31] [cursor=pointer]:
            - /url: /app/account/help
        - generic [ref=f2e35]:
          - generic [ref=f2e36]:
            - generic [ref=f2e37]: و
            - button "خروج از حساب کاربری" [ref=f2e39] [cursor=pointer]
          - button "مرکز اعلان‌ها" [ref=f2e45] [cursor=pointer]
          - button "باز کردن جستجوی سریع" [ref=f2e49] [cursor=pointer]
    - main [ref=f2e53]:
      - generic [ref=f2e54]:
        - generic [ref=f2e55]:
          - heading "مرکز اعلان‌ها" [level=1] [ref=f2e56]
          - paragraph [ref=f2e57]: صندوق پیام‌های درون‌برنامه، وضعیت ارسال ایمیل/پیامک و تأیید دوطرفهٔ اتصال والدین.
        - generic [ref=f2e58]:
          - generic [ref=f2e59]:
            - generic [ref=f2e60]:
              - heading "مرکز اعلان‌ها (0 خوانده‌نشده)" [level=1] [ref=f2e61]
              - paragraph [ref=f2e62]: همهٔ اعلان‌های درون‌برنامه‌ای، ایمیل و پیامک با رعایت مستقیم ترجیحات شما مدیریت می‌شوند.
            - link "تنظیمات اعلان‌ها" [ref=f2e64] [cursor=pointer]:
              - /url: /app/account/settings/notifications
          - generic [ref=f2e68]:
            - generic [ref=f2e69]:
              - button "همه" [ref=f2e70] [cursor=pointer]
              - button "اتصال والد" [ref=f2e71] [cursor=pointer]
              - button "کلاس و تکلیف" [ref=f2e72] [cursor=pointer]
              - button "یادآور آزمون" [ref=f2e73] [cursor=pointer]
              - button "هشدار مصرف" [ref=f2e74] [cursor=pointer]
              - button "تمدید پلن" [ref=f2e75] [cursor=pointer]
              - button "امنیت" [ref=f2e76] [cursor=pointer]
              - button "سیستمی" [ref=f2e77] [cursor=pointer]
              - generic [ref=f2e78]:
                - checkbox "فقط خوانده‌نشده‌ها" [ref=f2e79]
                - text: فقط خوانده‌نشده‌ها
            - generic [ref=f2e80]:
              - combobox "دسته اعلان آزمایشی" [ref=f2e81]:
                - option "یادآور آزمون" [selected]
                - option "هشدار مصرف"
                - option "تمدید پلن"
                - option "امنیت"
              - button "تست ارسال" [ref=f2e82] [cursor=pointer]
          - generic [ref=f2e86]: هیچ اعلانی در این فیلتر وجود ندارد.
  - alert [ref=f2e88]
```

# Test source

```ts
  225 |   const res = await context.request.put("/api/v1/account/preferences", {
  226 |     headers: {
  227 |       ...userAuthHeaders(token),
  228 |       "X-CSRF-Token": csrf,
  229 |       "Content-Type": "application/json",
  230 |     },
  231 |     data: prefs,
  232 |   });
  233 |   expect.soft(res.ok(), `preferences PUT (${theme}) → ${res.status()}`).toBeTruthy();
  234 |   await context.addInitScript(
  235 |     ({ key, value }) => {
  236 |       try {
  237 |         window.localStorage.setItem(key, JSON.stringify(value));
  238 |       } catch {
  239 |         /* ignore */
  240 |       }
  241 |     },
  242 |     { key: PREFS_KEY, value: prefs }
  243 |   );
  244 | }
  245 | 
  246 | /**
  247 |  * Switch theme through the app's own quick control (student toggle / admin
  248 |  * chip) and verify the resulting document data-theme afterwards.
  249 |  */
  250 | async function setThemeViaUi(page: Page, theme: "light" | "dark", role: "student" | "admin"): Promise<void> {
  251 |   for (let i = 0; i < 4; i++) {
  252 |     const mode = await page.evaluate(() => document.documentElement.getAttribute("data-theme"));
  253 |     if (mode === theme) return;
  254 |     const btn =
  255 |       role === "student"
  256 |         ? page.locator("button.theme-toggle").first()
  257 |         : page.locator('button[aria-label="تغییر سریع حالت رنگ"]').first();
  258 |     try {
  259 |       await btn.click({ timeout: 3000 });
  260 |     } catch {
  261 |       // Page without the theme control (immersive/standalone view) — record the
  262 |       // mismatch through the soft assertion below and continue the sweep.
  263 |       break;
  264 |     }
  265 |     await page.waitForTimeout(450);
  266 |   }
  267 |   const applied = await page.evaluate(() => document.documentElement.getAttribute("data-theme"));
  268 |   expect.soft(applied, `theme applied via UI (${role}/${theme})`).toBe(theme);
  269 | }
  270 | 
  271 | async function captureRoutes(
  272 |   page: Page,
  273 |   routes: Array<[string, string]>,
  274 |   tag: string,
  275 |   role: Role,
  276 |   theme: "light" | "dark"
  277 | ): Promise<void> {
  278 |   const pageErrors: string[] = [];
  279 |   const failedResponses: string[] = [];
  280 |   const failedRequests: string[] = [];
  281 |   page.on("pageerror", (err) => pageErrors.push(`pageerror: ${String(err).slice(0, 200)}`));
  282 |   page.on("console", (msg) => {
  283 |     if (msg.type() === "error") pageErrors.push(`console: ${msg.text().slice(0, 160)}`);
  284 |   });
  285 |   page.on("response", (response) => {
  286 |     if (response.status() >= 400) {
  287 |       failedResponses.push(`${response.status()} ${response.url()}`.slice(0, 260));
  288 |     }
  289 |   });
  290 |   page.on("requestfailed", (request) => {
  291 |     failedRequests.push(`${request.method()} ${request.url()} ${request.failure()?.errorText ?? ""}`.slice(0, 260));
  292 |   });
  293 | 
  294 |   let first = true;
  295 |   for (const [name, path] of routes) {
  296 |     await test.step(`shot ${tag}__${name}`, async () => {
  297 |       let gotoError: string | null = null;
  298 |       try {
  299 |         await page.goto(path, { waitUntil: "domcontentloaded" });
  300 |         await page.waitForLoadState("networkidle").catch(() => undefined);
  301 |       } catch (err) {
  302 |         gotoError = String(err).slice(0, 200);
  303 |       }
  304 |       await page.waitForTimeout(500);
  305 |       let themeReapplied = false;
  306 |       if (first) {
  307 |         first = false;
  308 |         if (role === "student" || role === "admin") {
  309 |           await setThemeViaUi(page, theme, role);
  310 |         }
  311 |         await page.waitForTimeout(350);
  312 |       } else if (role === "student" || role === "admin") {
  313 |         const mode = await page.evaluate(() => document.documentElement.getAttribute("data-theme"));
  314 |         if (mode !== theme) {
  315 |           // Recover the remaining sweep so later screenshots retain the target
  316 |           // theme, but keep the drift visible as a regression in diagnostics.
  317 |           themeReapplied = true;
  318 |           await setThemeViaUi(page, theme, role);
  319 |           await page.waitForTimeout(350);
  320 |         }
  321 |       }
  322 |       const overflow = await page.evaluate(
  323 |         () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  324 |       );
> 325 |       expect.soft(overflow, `${tag}__${name} horizontal overflow (px)`).toBeLessThanOrEqual(2);
      |                                                                         ^ Error: light__smallMobile__parent-school horizontal overflow (px)
  326 |       const bodyHeight = await page.evaluate(() => document.body.scrollHeight);
  327 |       expect.soft(bodyHeight, `${tag}__${name} body height`).toBeGreaterThan(120);
  328 |       const diag = await page.evaluate(() => {
  329 |         const vw = document.documentElement.clientWidth;
  330 |         const wide = Array.from(document.querySelectorAll("body *"))
  331 |           .filter((el) => {
  332 |             if (el.closest(".account-top-nav, .admin-side-nav, .sidebar, .admin-tabs")) return false;
  333 |             return el.getBoundingClientRect().right > vw + 2 || el.getBoundingClientRect().left < -2;
  334 |           })
  335 |           .slice(0, 3)
  336 |           .map((el) => {
  337 |             const cls = typeof el.className === "string" ? el.className : "";
  338 |             return `${el.tagName.toLowerCase()}.${cls.split(" ").filter(Boolean).slice(0, 2).join(".")}`;
  339 |           });
  340 |         const isVisible = (el: Element) => {
  341 |           const style = getComputedStyle(el);
  342 |           const rect = el.getBoundingClientRect();
  343 |           return style.display !== "none" && style.visibility !== "hidden" && rect.width > 0 && rect.height > 0;
  344 |         };
  345 |         const buttons = Array.from(document.querySelectorAll("button")).filter(isVisible);
  346 |         const unnamedButtons = buttons
  347 |           .filter((button) => {
  348 |             const labelledBy = (button.getAttribute("aria-labelledby") ?? "")
  349 |               .split(/\s+/)
  350 |               .map((id) => document.getElementById(id)?.textContent?.trim() ?? "")
  351 |               .filter(Boolean)
  352 |               .join(" ");
  353 |             const svgTitle = button.querySelector("svg title")?.textContent?.trim() ?? "";
  354 |             return !(
  355 |               button.getAttribute("aria-label")?.trim() ||
  356 |               button.getAttribute("title")?.trim() ||
  357 |               button.innerText?.trim() ||
  358 |               labelledBy ||
  359 |               svgTitle
  360 |             );
  361 |           })
  362 |           .slice(0, 10)
  363 |           .map((button) => {
  364 |             const cls = typeof button.className === "string" ? button.className : "";
  365 |             return `button.${cls.split(" ").filter(Boolean).slice(0, 2).join(".")}`;
  366 |           });
  367 |         const undersizedButtons = buttons
  368 |           .filter((button) => {
  369 |             if (button.getAttribute("aria-hidden") === "true") return false;
  370 |             const rect = button.getBoundingClientRect();
  371 |             return rect.width < 24 || rect.height < 24;
  372 |           })
  373 |           .slice(0, 10)
  374 |           .map((button) => {
  375 |             const rect = button.getBoundingClientRect();
  376 |             const cls = typeof button.className === "string" ? button.className : "";
  377 |             return `button.${cls.split(" ").filter(Boolean).slice(0, 2).join(".")} ${Math.round(rect.width)}x${Math.round(rect.height)}`;
  378 |           });
  379 |         const cacheRaw =
  380 |           window.localStorage.getItem("darsyar_admin_preferences_cache_v1") ??
  381 |           window.localStorage.getItem("darsyar_preferences_cache_v1");
  382 |         let cacheTheme = null;
  383 |         try {
  384 |           cacheTheme = JSON.parse(cacheRaw ?? "null")?.appearance?.color_mode ?? null;
  385 |         } catch {
  386 |           cacheTheme = null;
  387 |         }
  388 |         return {
  389 |           dataTheme: document.documentElement.getAttribute("data-theme"),
  390 |           bodyBg: getComputedStyle(document.body).backgroundColor,
  391 |           bodyColor: getComputedStyle(document.body).color,
  392 |           brandAccent: getComputedStyle(document.documentElement).getPropertyValue("--teal").trim().toLowerCase(),
  393 |           canvasToken: getComputedStyle(document.documentElement).getPropertyValue("--canvas").trim().toLowerCase(),
  394 |           cacheTheme,
  395 |           unnamedButtons,
  396 |           undersizedButtons,
  397 |           url: location.href.slice(0, 120),
  398 |           title: document.title.slice(0, 60),
  399 |           text: (document.body?.innerText ?? "").replace(/\s+/g, " ").slice(0, 90),
  400 |           wide,
  401 |         };
  402 |       });
  403 |       const serverErrors = failedResponses.filter((item) => /^5\d\d\s/.test(item));
  404 |       expect.soft(serverErrors, `${tag}__${name} server errors`).toEqual([]);
  405 | 
  406 |       expect.soft(themeReapplied, `${tag}__${name} theme must persist across route changes`).toBe(false);
  407 |       expect.soft(diag.unnamedButtons, `${tag}__${name} buttons must have accessible names`).toEqual([]);
  408 | 
  409 |       const expectedAccent = theme === "light" ? "#4f46e5" : "#a5b4fc";
  410 |       const expectedCanvas = theme === "light" ? "#f5f6fc" : "#11152a";
  411 |       expect.soft(diag.brandAccent, `${tag}__${name} default brand accent`).toBe(expectedAccent);
  412 |       expect.soft(diag.canvasToken, `${tag}__${name} default canvas token`).toBe(expectedCanvas);
  413 |       await fsp.appendFile(
  414 |         `${SHOTS}/diagnostics.jsonl`,
  415 |         JSON.stringify({
  416 |           shot: `${tag}__${name}`,
  417 |           overflow,
  418 |           bodyHeight,
  419 |           themeReapplied,
  420 |           gotoError,
  421 |           pageErrors: pageErrors.splice(0),
  422 |           failedResponses: failedResponses.splice(0),
  423 |           failedRequests: failedRequests.splice(0),
  424 |           ...diag,
  425 |         }) + "\n",
```
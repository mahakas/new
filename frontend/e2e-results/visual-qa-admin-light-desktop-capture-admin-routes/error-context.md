# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: visual-qa.spec.ts >> admin light desktop >> capture admin routes
- Location: e2e/visual-qa.spec.ts:457:7

# Error details

```
Error: light__desktop__admin-overview buttons must have accessible names

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "button.outline-button.ds-btn",
+   "button.outline-button.ds-btn",
+ ]
```

```
Error: light__desktop__admin-books buttons must have accessible names

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "button.outline-button.ds-btn",
+   "button.outline-button.ds-btn",
+ ]
```

```
Error: light__desktop__admin-verification-tab server errors

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "500 http://127.0.0.1:3000/api/v1/admin/verification/overview?days=30",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f46e1]:
  - main [ref=f46e2]:
    - generic [ref=f46e3]:
      - generic [ref=f46e4]: درسیار · مدیریت
      - navigation "بخش‌های مدیریت" [ref=f46e9]:
        - link "پنل اصلی" [ref=f46e10] [cursor=pointer]:
          - /url: /admin
        - link "نظام آموزشی" [ref=f46e13] [cursor=pointer]:
          - /url: /admin/education
        - link "ارائه‌دهنده‌ها" [ref=f46e17] [cursor=pointer]:
          - /url: /admin/providers
        - link "نقش‌ها و سهمیه‌ها" [ref=f46e21] [cursor=pointer]:
          - /url: /admin/roles
        - link "شفافیت" [ref=f46e27] [cursor=pointer]:
          - /url: /admin/observability
      - button "خروج" [ref=f46e31] [cursor=pointer]
    - generic [ref=f46e35]:
      - generic [ref=f46e37]:
        - heading "پروندهٔ یادگیرنده" [level=1] [ref=f46e38]
        - paragraph [ref=f46e39]: حافظهٔ L1/L2/L3 هر کاربر را ببین و ویرایش کن؛ گفت‌وگوهای حذف‌شده و پیوندهای مفهومی بین پایه‌ها را مدیریت کن.
      - generic [ref=f46e40]: دسترسی محافظت‌شده · همهٔ کلیدهای API رمزنگاری‌شده ذخیره می‌شوند و هرگز در پاسخ‌های API بازگردانده نمی‌شوند.
      - generic [ref=f46e45]:
        - generic [ref=f46e46]:
          - generic [ref=f46e47]:
            - heading "والد آزمون" [level=2] [ref=f46e48]
            - paragraph [ref=f46e59]: "09120000004"
          - generic [ref=f46e60]:
            - generic [ref=f46e61] [cursor=pointer]: L1 · 0
            - generic [ref=f46e62] [cursor=pointer]: L2 · 0
            - generic [ref=f46e63] [cursor=pointer]: L3 · 0
        - tablist [ref=f46e64]:
          - tab "بازرس حافظه" [selected] [ref=f46e65] [cursor=pointer]
          - tab "گفت‌وگوهای حذف‌شده (0)" [ref=f46e66] [cursor=pointer]
        - generic [ref=f46e67]:
          - generic [ref=f46e68]:
            - heading "L3 · پروفایل بلندمدت" [level=3] [ref=f46e69]
            - paragraph [ref=f46e70]: هنوز پروفایلی ساخته نشده است.
          - generic [ref=f46e71]:
            - heading "L2 · واقعیت‌های هر کتاب و فصل" [level=3] [ref=f46e72]
            - paragraph [ref=f46e73]: هنوز واقعیتی ثبت نشده است.
            - generic [ref=f46e74]:
              - heading "افزودن واقعیت (توسط مدیر)" [level=4] [ref=f46e75]
              - generic [ref=f46e76]:
                - combobox [ref=f46e77]:
                  - option "یادداشت" [selected]
                  - option "تسلط"
                  - option "ضعف"
                - combobox [ref=f46e78]:
                  - option "بدون کتاب (کلی)" [selected]
                  - option "کتاب آزمون بصری (پایهٔ ششم) · پایه 6"
                  - option "فیزیک ۳ — کتاب آزمایشی · پایه 12"
                - spinbutton "فصل" [ref=f46e79]
                - textbox "موضوع کوتاه" [ref=f46e80]
              - textbox "متن واقعیت به فارسی" [ref=f46e81]
              - button "افزودن" [ref=f46e82] [cursor=pointer]
          - generic [ref=f46e83]:
            - heading "L1 · ردپای نشست‌ها (فقط خواندنی)" [level=3] [ref=f46e84]
            - paragraph [ref=f46e85]: ردپای نشستی ثبت نشده است.
            - group [ref=f46e86]:
              - generic "نمایش 0 نوبت اخیر" [ref=f46e87]
          - button "بازنشانی کل حافظه" [ref=f46e89] [cursor=pointer]
        - generic [ref=f46e93]:
          - heading "پیوندهای مفهومی بین پایه‌ها (Konkoor)" [level=3] [ref=f46e94]
          - paragraph [ref=f46e98]: پیوند فصل‌ها به هم اجازه می‌دهد جستجوی چندپایه، منبع‌های مرتبط از پایهٔ دیگر را هم پیدا کند. هر پیوند فقط با تأیید مدیر ساخته می‌شود.
          - list [ref=f46e99]:
            - listitem [ref=f46e100]: پیوندی ثبت نشده است.
          - generic [ref=f46e101]:
            - combobox [ref=f46e102]:
              - option "کتاب مبدأ" [selected]
              - option "کتاب آزمون بصری (پایهٔ ششم) · پایه 6"
              - option "فیزیک ۳ — کتاب آزمایشی · پایه 12"
            - spinbutton "فصل مبدأ" [ref=f46e103]
            - combobox [ref=f46e104]:
              - option "مفهوم یکسان" [selected]
              - option "پیش‌نیاز"
              - option "مرتبط"
            - combobox [ref=f46e105]:
              - option "کتاب مقصد" [selected]
              - option "کتاب آزمون بصری (پایهٔ ششم) · پایه 6"
              - option "فیزیک ۳ — کتاب آزمایشی · پایه 12"
            - spinbutton "فصل مقصد" [ref=f46e106]
            - textbox "برچسب (اختیاری)" [ref=f46e107]
            - button "ثبت پیوند" [disabled] [ref=f46e108]
  - alert [ref=f46e109]
```

# Test source

```ts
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
  325 |       expect.soft(overflow, `${tag}__${name} horizontal overflow (px)`).toBeLessThanOrEqual(2);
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
> 404 |       expect.soft(serverErrors, `${tag}__${name} server errors`).toEqual([]);
      |                                                                  ^ Error: light__desktop__admin-verification-tab server errors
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
  426 |         "utf8"
  427 |       );
  428 |       await page.screenshot({ path: `${SHOTS}/${tag}__${name}.jpg`, type: "jpeg", quality: 88, fullPage: true });
  429 |     });
  430 |   }
  431 | }
  432 | 
  433 | test.describe("landing", () => {
  434 |   for (const [vpName, vp] of Object.entries(VIEWPORTS)) {
  435 |     test(`public landing ${vpName}`, async ({ page }) => {
  436 |       await page.setViewportSize(vp);
  437 |       await page.goto("/", { waitUntil: "domcontentloaded" });
  438 |       await page.waitForLoadState("networkidle").catch(() => undefined);
  439 |       await page.waitForTimeout(600);
  440 |       await page.screenshot({ path: `${SHOTS}/landing__${vpName}__landing.jpg`, type: "jpeg", quality: 88, fullPage: true });
  441 |     });
  442 |   }
  443 | });
  444 | 
  445 | for (const theme of ["light", "dark"] as const) {
  446 |   for (const [vpName, vp] of Object.entries(VIEWPORTS)) {
  447 |     test.describe(`student ${theme} ${vpName}`, () => {
  448 |       test(`capture student routes`, async ({ context, page }) => {
  449 |         test.setTimeout(300_000);
  450 |         await page.setViewportSize(vp);
  451 |         await loginUser(context, STUDENT_PHONE, STUDENT_PASSWORD, "student");
  452 |         await captureRoutes(page, STUDENT_ROUTES, `${theme}__${vpName}`, "student", theme);
  453 |       });
  454 |     });
  455 | 
  456 |     test.describe(`admin ${theme} ${vpName}`, () => {
  457 |       test(`capture admin routes`, async ({ context, page }) => {
  458 |         test.setTimeout(300_000);
  459 |         await page.setViewportSize(vp);
  460 |         const token = await loginAdmin(context);
  461 |         const userId = await findAdminUserId(context, token);
  462 |         expect.soft(userId, "admin detail route fixture").toBeTruthy();
  463 |         const routes: Array<[string, string]> = userId
  464 |           ? [...ADMIN_ROUTES, ["admin-user-detail", `/admin/users/${encodeURIComponent(userId)}`]]
  465 |           : ADMIN_ROUTES;
  466 |         await captureRoutes(page, routes, `${theme}__${vpName}`, "admin", theme);
  467 |       });
  468 |     });
  469 | 
  470 |     test.describe(`parent ${theme} ${vpName}`, () => {
  471 |       test(`capture parent routes`, async ({ context, page }) => {
  472 |         test.setTimeout(180_000);
  473 |         await page.setViewportSize(vp);
  474 |         const token = await loginUser(context, PARENT_PHONE, PARENT_PASSWORD, "parent");
  475 |         await setUserTheme(context, token, theme);
  476 |         await captureRoutes(page, PARENT_ROUTES, `${theme}__${vpName}`, "parent", theme);
  477 |       });
  478 |     });
  479 | 
  480 |     test.describe(`teacher ${theme} ${vpName}`, () => {
  481 |       test(`capture teacher routes`, async ({ context, page }) => {
  482 |         test.setTimeout(180_000);
  483 |         await page.setViewportSize(vp);
  484 |         const token = await loginUser(context, TEACHER_PHONE, TEACHER_PASSWORD, "teacher");
  485 |         await setUserTheme(context, token, theme);
  486 |         await captureRoutes(page, TEACHER_ROUTES, `${theme}__${vpName}`, "teacher", theme);
  487 |       });
  488 |     });
  489 |   }
  490 | }
  491 | 
```
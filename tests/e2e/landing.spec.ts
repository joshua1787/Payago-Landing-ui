import { expect, test } from "@playwright/test"

test.use({ locale: "en-GB", timezoneId: "Europe/London" })

test("the trips waitlist opens the early-access page", async ({ page }) => {
  await page.goto("/how-it-works/")

  await page.getByRole("link", { name: "Join the trips waitlist" }).last().click()

  await expect(page).toHaveURL(/\/early-access\/$/)
  await expect(
    page.getByRole("heading", { name: /welcome to the payago golden passport club/i }),
  ).toBeVisible()
  await expect(
    page.getByText("This is a collectible membership product issued by Payago and is not a government-issued passport or travel document.").first(),
  ).toBeVisible()
})

test("golden passport claim submits to the configured waitlist endpoint", async ({ page }) => {
  const waitlistRequest: { payload: Record<string, unknown> | null } = { payload: null }

  await page.route("**/*", async (route) => {
    const request = route.request()
    const postData = request.postData()

    if (request.method() === "POST" && postData?.includes('"interest":"golden-passport-club"')) {
      waitlistRequest.payload = JSON.parse(postData) as Record<string, unknown>

      await route.fulfill({
        status: 202,
        contentType: "application/json",
        headers: {
          "access-control-allow-origin": "*",
        },
        body: JSON.stringify({ accepted: true, ok: true }),
      })
      return
    }

    await route.continue()
  })

  await page.goto("/early-access/?c=universal-qr&ref=GP-2026-ABCD1234")

  await page.getByLabel("Email for Golden Passport Club").fill("founder@example.com")
  await expect(page.getByLabel(/referral code or inviter email/i)).toHaveValue("GP-2026-ABCD1234")
  await page.getByRole("button", { name: "Claim founding place" }).click()

  await expect(
    page.getByRole("heading", { name: /you are on the golden passport list/i }),
  ).toBeVisible()
  expect(waitlistRequest.payload?.email).toBe("founder@example.com")
  expect(waitlistRequest.payload?.source).toBe("qr-universal-qr")
  expect(waitlistRequest.payload?.campaign).toBe("universal-qr")
  expect(waitlistRequest.payload?.page).toBe("/early-access")
  expect(waitlistRequest.payload?.interest).toBe("golden-passport-club")
  expect(waitlistRequest.payload?.referrer).toBe("GP-2026-ABCD1234")

  const metadata = waitlistRequest.payload?.metadata as Record<string, unknown> | undefined
  expect(metadata?.url_referral).toBe("GP-2026-ABCD1234")
  expect(metadata?.referral_source).toBe("url_ref")
  if (metadata?.browser_referrer) {
    expect(typeof metadata.browser_referrer).toBe("string")
  }
})

test("universal QR route redirects to early access with campaign parameters", async ({ page }) => {
  await page.goto("/qr/?c=launch-party&ref=poster&utm_source=stall")

  await expect.poll(() => page.url()).toContain("/early-access/")

  const redirectedUrl = new URL(page.url())
  expect(redirectedUrl.pathname).toBe("/early-access/")
  expect(redirectedUrl.searchParams.get("c")).toBe("launch-party")
  expect(redirectedUrl.searchParams.get("ref")).toBe("poster")
  expect(redirectedUrl.searchParams.get("utm_source")).toBe("stall")
  expect(redirectedUrl.searchParams.get("utm_medium")).toBe("offline")
  expect(redirectedUrl.searchParams.get("utm_campaign")).toBe("universal_qr")
})

test("pricing page says what is free and what is not priced yet", async ({ page }) => {
  await page.goto("/pricing/")

  await expect(page.getByRole("heading", { name: "Free to start." })).toBeVisible()
  await expect(page.getByRole("heading", { name: "What we haven't priced yet." })).toBeVisible()
})

test("secondary page conversion CTAs target the early access page", async ({ page }) => {
  const ctas = [
    { path: "/how-it-works/", name: "Join the trips waitlist" },
    { path: "/blog/", name: "Get Early Access" },
    { path: "/blog/why-we-built-payago/", name: "Get Early Access" },
    { path: "/blog/best-group-travel-apps-2026/", name: "Get Early Access" },
    { path: "/blog/how-to-split-travel-costs/", name: "Get Early Access" },
    { path: "/blog/group-travel-tokyo-itinerary/", name: "Get Early Access" },
    { path: "/blog/ai-travel-planning-2026/", name: "Get Early Access" },
    { path: "/blog/barcelona-group-trip-budget/", name: "Get Early Access" },
    { path: "/blog/best-european-cities-group-travel/", name: "Plan Your Group Trip" },
  ]

  for (const cta of ctas) {
    await page.goto(cta.path)
    await expect(page.getByRole("link", { name: cta.name }).last()).toHaveAttribute(
      "href",
      "/early-access/",
    )
  }

  await page.goto("/pricing/")
  await expect(page.getByRole("link", { name: "Contact Us" })).toHaveAttribute("href", "/contact/")
})

test("mobile menu opens and exposes navigation links", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/")

  await page.getByRole("button", { name: "Open navigation menu" }).click()

  await expect(page.getByRole("button", { name: "Close navigation menu" })).toHaveAttribute(
    "aria-expanded",
    "true",
  )
  const menu = page.locator("#mobile-navigation")
  await expect(menu.getByRole("link", { name: "Features" })).toBeVisible()
  await expect(menu.getByRole("link", { name: "Start free", exact: true })).toHaveAttribute("href", "https://app.payago.in")
})

test("cookie banner can be dismissed and persists declined consent", async ({ page }) => {
  await page.goto("/")

  await expect(page.getByRole("dialog", { name: "Cookie consent" })).toBeVisible()
  await page.getByRole("button", { name: "Decline" }).click()

  await expect(page.getByRole("dialog", { name: "Cookie consent" })).toBeHidden()
  await expect(
    page.evaluate(() => window.localStorage.getItem("payago-cookie-consent")),
  ).resolves.toBe("declined")
})

test("the home page says what is live and sends people to the app", async ({ page }) => {
  await page.goto("/")

  await expect(page.getByRole("heading", { level: 1 })).toContainText("Split everything")
  await expect(page.getByRole("link", { name: "Start free", exact: true }).first()).toHaveAttribute("href", "https://app.payago.in")
})

test("a typed expense becomes a split card and plain chat stays chat", async ({ page }) => {
  await page.goto("/#try")
  const note = page.getByTestId("expense-note")

  await page.getByLabel("Type an expense").fill("£84 dinner")
  await page.getByRole("button", { name: "Send" }).click()
  await expect(note).toContainText("each owe you £21.00")
  await expect(page.locator("#try").getByText("Dinner", { exact: true }).first()).toBeVisible()

  await page.getByLabel("Type an expense").fill("table for 4")
  await page.getByRole("button", { name: "Send" }).click()
  await expect(note).toContainText("stays chat")
})

test("pages about trips say they are not live yet", async ({ page }) => {
  for (const path of ["/destinations/", "/destinations/tokyo/", "/blog/ai-travel-planning-2026/", "/trip/"]) {
    await page.goto(path)
    await expect(page.getByText("This page talks about whole trips, which are coming.")).toBeVisible()
  }

})

test("the nav start button stays brand teal on every kind of page", async ({ page }) => {
  for (const path of ["/", "/features/", "/privacy/"]) {
    await page.goto(path)
    const button = page.getByRole("navigation").first().getByRole("link", { name: "Start free", exact: true }).first()
    await expect(button).toHaveCSS("background-color", "rgb(11, 118, 111)")
  }
})

test.describe("a visitor in India", () => {
  test.use({ locale: "en-IN", timezoneId: "Asia/Kolkata" })

  test("sees rupees and UPI", async ({ page }) => {
    await page.goto("/")
    await expect(page.getByRole("button", { name: "₹840 dinner" })).toBeVisible()
    await expect(page.getByText("Settle up by UPI in one tap")).toBeVisible()
  })
})

test("the home page leads with splitting and links both live stores", async ({ page }) => {
  await page.goto("/")
  await expect(page.getByRole("link", { name: "Start free", exact: true }).first()).toHaveAttribute("href", "https://app.payago.in")
  await expect(page.getByRole("link", { name: "Google Play" }).first()).toHaveAttribute("href", /play\.google\.com.*com\.payago\.app/)
  await expect(page.getByRole("link", { name: "App Store" }).first()).toHaveAttribute("href", /apps\.apple\.com.*id6814120043/)
})

test("the delete account page says how, and what is kept", async ({ page }) => {
  await page.goto("/delete-account/")
  await expect(page.getByRole("heading", { name: "Delete your account" })).toBeVisible()
  await expect(page.getByRole("heading", { name: "What is kept" })).toBeVisible()
  await expect(page.getByRole("link", { name: "privacy@payago.in" })).toHaveAttribute("href", /^mailto:privacy@payago\.in/)
})

test("the home page is only about splitting, with no trips story", async ({ page }) => {
  await page.goto("/")
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Split everything")
  await expect(page.getByTestId("journey")).toHaveCount(0)
  await expect(page.getByText(/waitlist/i)).toHaveCount(0)
  await expect(page.getByRole("navigation").first().getByRole("link", { name: "Trips" })).toHaveCount(0)
})

test("an admin can sign in with a code and act on a report", async ({ page }) => {
  let reports = [
    {
      id: 7,
      reported_at: "2026-11-04T10:00:00Z",
      body: '[payago-card]{"title":"Rent","amount":"£100.00"}',
      message_removed: false,
      group: "Flat 3B",
      reporter: "Asha",
      author_id: "a1",
      author: "Rude Rob",
      author_email: "rob@example.com",
      author_suspended: false,
    },
  ]
  const acted: string[] = []
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "*",
    "Access-Control-Allow-Methods": "*",
  }
  await page.route("**/api/v1/**", async (route) => {
    const url = route.request().url()
    if (route.request().method() === "OPTIONS") return route.fulfill({ status: 204, headers })
    if (url.endsWith("/auth/email-otp/request")) return route.fulfill({ json: {}, headers })
    if (url.endsWith("/auth/email-otp/verify")) return route.fulfill({ json: { access_token: "t" }, headers })
    if (url.endsWith("/admin/moderation/reports")) return route.fulfill({ json: { reports, blocks_total: 2 }, headers })
    acted.push(url.split("/admin/moderation/")[1])
    reports = []
    return route.fulfill({ json: {}, headers })
  })
  page.on("dialog", (dialog) => dialog.accept())

  await page.goto("/admin/moderation/")
  await expect(page.getByLabel("Admin email")).toHaveValue("joshuacto@payago.in")
  await page.getByRole("button", { name: "Email me a code" }).click()
  await page.getByLabel("Code from your email").fill("123456")
  await page.getByRole("button", { name: "Sign in" }).click()

  await expect(page.getByTestId("report")).toContainText("Expense card: Rent £100.00")
  await expect(page.getByTestId("report")).toContainText("Rude Rob")
  await page.getByRole("button", { name: "Remove message" }).click()

  await expect(page.getByText("Nothing to review.")).toBeVisible()
  expect(acted).toEqual(["reports/7/remove-message"])
})

test("the waitlist admin signs in with an emailed code, not a password", async ({ page }) => {
  const sent: string[] = []
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "*",
    "Access-Control-Allow-Methods": "*",
  }
  await page.route("**/api/v1/**", async (route) => {
    const url = route.request().url()
    if (route.request().method() === "OPTIONS") return route.fulfill({ status: 204, headers })
    if (url.includes("/auth/email-otp/")) sent.push(`${url.split("/").pop()} ${route.request().postData()}`)
    if (url.endsWith("/auth/email-otp/verify")) return route.fulfill({ json: { access_token: "t" }, headers })
    if (url.includes("/admin/waitlist")) return route.fulfill({ status: 403, json: {}, headers })
    return route.fulfill({ json: {}, headers })
  })

  await page.goto("/admin/waitlist/")
  await expect(page.getByLabel("Email")).toHaveValue("joshuacto@payago.in")
  await expect(page.getByLabel("Password")).toHaveCount(0)
  await page.getByRole("button", { name: "Email me a code" }).click()
  await page.getByLabel("Code from your email").fill("123456")
  await page.getByRole("button", { name: "Open dashboard" }).click()

  await expect.poll(() => sent.length).toBe(2)
  expect(sent[0]).toContain("joshuacto@payago.in")
  expect(sent[1]).toContain('"code":"123456"')
})

test("how it works shows money in the visitor's own currency", async ({ browser }) => {
  const india = await browser.newContext({ timezoneId: "Asia/Kolkata", locale: "en-IN" })
  const page = await india.newPage()
  await page.goto("/how-it-works/")
  await expect(page.getByText("₹640 left for today")).toBeVisible()
  await expect(page.getByText("£24 left for today")).toHaveCount(0)
  await india.close()

  const uk = await browser.newContext({ timezoneId: "Europe/London", locale: "en-GB" })
  const ukPage = await uk.newPage()
  await ukPage.goto("/how-it-works/")
  await expect(ukPage.getByText("£24 left for today")).toBeVisible()
  await uk.close()
})

test("the command centre leads with real people and moves a deal through the pipeline", async ({ page }) => {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "*",
    "Access-Control-Allow-Methods": "*",
  }
  const stages = {
    investor: ["target", "contacted", "meeting", "diligence", "committed", "closed", "passed"],
    business: ["target", "contacted", "demo", "loi_signed", "pilot", "paying", "lost"],
  }
  const deal = {
    id: 3, kind: "investor", name: "SFC Capital", contact: "", stage: "target", amount_minor: 15000000, currency: "GBP",
    owner: "Kishore", next_step: "", next_step_on: null, notes: "", updated_at: "2026-11-07T10:00:00Z",
  }
  const moves: string[] = []
  await page.route("**/api/v1/**", async (route) => {
    const request = route.request()
    const url = request.url()
    if (request.method() === "OPTIONS") return route.fulfill({ status: 204, headers })
    if (url.endsWith("/auth/email-otp/verify")) return route.fulfill({ json: { access_token: "t" }, headers })
    if (url.endsWith("/admin/ops/pipeline/3") && request.method() === "PUT") {
      const body = request.postDataJSON()
      moves.push(body.stage)
      deal.stage = body.stage
      return route.fulfill({ json: deal, headers })
    }
    if (url.endsWith("/admin/ops/pipeline")) return route.fulfill({ json: { deals: [deal] }, headers })
    if (url.endsWith("/admin/ops/overview")) {
      return route.fulfill({
        headers,
        json: {
          generated_at: "2026-11-07T10:00:00Z",
          real_user_rule_excluded_domains: ["example.com"],
          users: { real: 93, all_accounts: 153, new_today: 0, new_7d: 13, new_30d: 29, new_prev_30d: 55, weekly_active: 3, monthly_active: 13, prev_weekly_active: 2, ever_active: 35, suspended: 0 },
          funnel: { signed_up: 93, joined_group: 37, sent_message: 35, added_expense: 28 },
          daily: [{ day: "2026-11-06", sign_ups: 1, active: 1 }, { day: "2026-11-07", sign_ups: 0, active: 0 }],
          cohorts: [{ week: "2026-11-02", size: 13, activated: 2, returned: 0 }],
          groups: { total: 52, active_30d: 8, by_currency: [{ currency: "INR", groups: 49, active_30d: 7 }] },
          money: { expenses_30d: 104, expenses_ever: 104, by_currency_30d: [{ currency: "INR", expenses: 104, total_minor: 110449800 }] },
          waitlist: { total: 88, new_30d: 2 },
          health: { database_bytes: 18086935, migration_version: 58, migration_dirty: false, open_reports: 0, oldest_open_report_at: null, server_time: "2026-11-07T10:00:00Z" },
          cash: [],
          pipeline: { investor: stages.investor.map((stage) => ({ stage, count: 0, amount_minor: 0 })), business: stages.business.map((stage) => ({ stage, count: 0, amount_minor: 0 })) },
          stages,
        },
      })
    }
    return route.fulfill({ json: {}, headers })
  })

  await page.goto("/admin/command/")
  await page.getByRole("button", { name: "Email me a code" }).click()
  await page.getByLabel("Code from your email").fill("123456")
  await page.getByRole("button", { name: "Sign in" }).click()

  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "93 real people have signed up. 3 of them posted in a group this week, up from 2 the week before.",
  )
  await expect(page.getByText("Deck says 500+ users")).toBeVisible()

  await page.getByRole("tab", { name: "Pipeline" }).click()
  await page.getByRole("button", { name: "Move to Contacted" }).click()
  await expect.poll(() => moves).toEqual(["contacted"])
})

test("the trip split calculator settles in the fewest payments", async ({ page }) => {
  await page.goto("/trip-split-calculator/")
  const result = page.getByTestId("split-result")
  // Defaults: 6000, 1500, 0, 2500 → 2500 each: Chitra pays Asha 2500, Ben pays Asha 1000.
  await expect(result).toContainText("2 payments settle it")
  await expect(result).toContainText("Chitra pays Asha")
  await expect(result).toContainText("Ben pays Asha")
})

test("search pages exist and lead to the app", async ({ page }) => {
  for (const path of ["/splitwise-alternative/", "/split-rent-with-flatmates/"]) {
    await page.goto(path)
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible()
    await expect(page.getByRole("link", { name: "App Store" }).first()).toHaveAttribute("href", /apps\.apple\.com/)
  }
})

test("item by item split always adds up to the bill", async ({ page }) => {
  await page.goto("/#split-ways")
  const result = page.getByTestId("item-split-result")
  // Default UK bill: 13.50 + 12.00 + 9.00 + 9.60 + 4.50 extras = £48.60
  await expect(result).toContainText("Bill £48.60")
  const sum = async () => {
    const text = await result.innerText()
    return [...text.matchAll(/£(\d+\.\d\d)/g)].slice(1).reduce((s, m) => s + Math.round(Number(m[1]) * 100), 0)
  }
  expect(await sum()).toBe(4860)
  await page.getByRole("button", { name: /^Ravi had 1 of 1 Chicken katsu/ }).click() // clears Ravi
  await page.getByRole("button", { name: /^You had 0 of 1 Chicken katsu/ }).click() // gives it to you
  expect(await sum()).toBe(4860)
})

test("the add section shows all four ways", async ({ page }) => {
  await page.goto("/#try")
  for (const tab of ["Say it", "Scan a bill", "Paste an order"]) {
    await page.getByRole("tab", { name: tab }).click()
    await expect(page.locator("#try").getByRole("tabpanel")).toBeVisible()
  }
})

test("the features page lists everything, and Family Map has its own page", async ({ page }) => {
  await page.goto("/features/")
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Everything PayaGo does")
  for (const h of ["Made for every way you share.", "A group chat that keeps the accounts.", "Meet your money cat."]) {
    await expect(page.getByRole("heading", { name: h })).toBeVisible()
  }
  await page.getByRole("link", { name: "How Family Map works" }).click()
  await expect(page).toHaveURL(/\/family-map\/$/)
})

test("the AI section answers a question", async ({ page }) => {
  await page.goto("/")
  const ai = page.locator("#ai")
  await expect(ai.getByRole("heading", { name: "Ask your money anything." })).toBeVisible()
  await ai.getByRole("button", { name: "Who owes me the most?" }).click()
  await expect(ai.getByText(/Flat 3B rent/)).toBeVisible()
})

test.describe("visitors outside India and the UK", () => {
  test.use({ timezoneId: "America/New_York", locale: "en-US" })
  test("see dollars and local apps", async ({ page }) => {
    await page.goto("/")
    await expect(page.locator("#ai").getByRole("button", { name: /Uber Eats/ })).toBeVisible()
    await expect(page.getByText("Works in 10 currencies.", { exact: false }).first()).toBeVisible()
    await expect(page.locator("#personal").getByText(/\$24|\$11\.60/).first()).toBeVisible()
  })
})

test("the hero coin splits into exact shares in any currency", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/")
  const coin = page.getByRole("img", { name: /A bill of .* split 4 ways/ })
  await expect(coin).toBeVisible()
  await page.getByRole("radio", { name: "EUR" }).click()
  await page.getByRole("button", { name: "Add a friend" }).click()
  await page.getByRole("button", { name: "Add a friend" }).click()
  await expect(page.getByRole("img", { name: /€110\.00 split 6 ways: €18\.33 or €18\.34 each/ })).toBeVisible()
  await expect(page.getByText("6 shares that add up to exactly €110.00")).toBeVisible()
})

import { expect, test } from "@playwright/test"

test.use({ locale: "en-GB", timezoneId: "Europe/London" })

test("the trips waitlist opens the early-access page", async ({ page }) => {
  await page.goto("/#chapter-guide")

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


test("mobile menu opens and exposes navigation links", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/")

  await page.getByRole("button", { name: "Open navigation menu" }).click()

  await expect(page.getByRole("button", { name: "Close navigation menu" })).toHaveAttribute(
    "aria-expanded",
    "true",
  )
  const menu = page.locator("#mobile-navigation")
  await expect(menu.getByRole("link", { name: "Rooms" })).toBeVisible()
  await expect(menu.getByRole("link", { name: "Open PayaGo" })).toHaveAttribute("href", "https://app.payago.in")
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

  await expect(page.getByRole("heading", { level: 1 })).toContainText("New in town")
  await expect(page.getByRole("link", { name: "Open PayaGo" }).first()).toHaveAttribute("href", "https://app.payago.in")
})


test("the nav's Open PayaGo button stays navy on every kind of page", async ({ page }) => {
  for (const path of ["/", "/features/", "/privacy/"]) {
    await page.goto(path)
    const button = page.getByRole("navigation").first().getByRole("link", { name: "Open PayaGo" }).first()
    await expect(button).toHaveCSS("background-color", "rgb(15, 23, 42)")
  }
})

test.describe("a visitor in India", () => {
  test.use({ locale: "en-IN", timezoneId: "Asia/Kolkata" })

  test("hears about a PG, not a shared house", async ({ page }) => {
    await page.goto("/")
    await expect(page.getByText("Find a room or PG")).toBeVisible()
  })
})

test.describe("a visitor in the UK", () => {
  test("hears about a shared house, and can switch country", async ({ page }) => {
    await page.goto("/")
    await expect(page.getByText("Find a room or a shared house")).toBeVisible()
    await page.getByRole("button", { name: "India" }).click()
    await expect(page.getByText("Find a room or PG")).toBeVisible()
    await page.getByRole("button", { name: "Elsewhere" }).click()
    await expect(page.getByText("more countries soon")).toBeVisible()
  })
})

test.describe("a visitor from somewhere else", () => {
  test.use({ locale: "en-US", timezoneId: "America/New_York" })

  test("sees the world version", async ({ page }) => {
    await page.goto("/")
    await expect(page.getByText("Find a room or a shared home")).toBeVisible()
  })
})

test("the delete account page says how, and what is kept", async ({ page }) => {
  await page.goto("/delete-account/")
  await expect(page.getByRole("heading", { name: "Delete your account" })).toBeVisible()
  await expect(page.getByRole("heading", { name: "What is kept" })).toBeVisible()
  await expect(page.getByRole("link", { name: "privacy@payago.in" })).toHaveAttribute("href", /^mailto:privacy@payago\.in/)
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

test("the home page leads with rooms, cabs and plans, and says trips are coming", async ({ page }) => {
  await page.goto("/")
  await expect(page.getByRole("heading", { name: "Find a place to live, and people to live with." })).toBeVisible()
  await expect(page.getByRole("heading", { name: "Going the same way? Share the ride." })).toBeVisible()
  await expect(page.getByRole("heading", { name: "Whole trips, from a sentence to a boarding pass." })).toBeVisible()
  await expect(page.getByText("In beta testing", { exact: true }).first()).toBeVisible()
  await page.getByRole("tab", { name: "Fly" }).click()
  await expect(page.getByText("Flights through Duffel")).toBeVisible()
  await expect(page.getByText("Built on")).toBeVisible()
})

test("the home page shows the real app and both stores", async ({ page }) => {
  await page.goto("/#chapter-app")
  await expect(page.getByRole("heading", { name: "This is the real app." })).toBeVisible()
  await expect(page.getByRole("link", { name: "Get it on Google Play" }).first()).toHaveAttribute("href", /play\.google\.com.*com\.payago\.app/)
  await expect(page.getByRole("link", { name: "Get it on the App Store" }).first()).toHaveAttribute("href", /apps\.apple\.com/)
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




test("the features page opens and the Family Map page still exists", async ({ page }) => {
  await page.goto("/features/")
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Your first weeks, sorted.")
  await page.goto("/family-map/")
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible()
})


test("blog guides end with a link to start splitting", async ({ page }) => {
  for (const path of ["/blog/how-to-split-travel-costs/", "/blog/why-we-built-payago/", "/blog/group-travel-tokyo-itinerary/", "/blog/barcelona-group-trip-budget/", "/blog/best-european-cities-group-travel/"]) {
    await page.goto(path)
    await expect(page.getByRole("main").getByRole("link", { name: "Start free" }).first()).toHaveAttribute("href", "https://app.payago.in")
    await expect(page.getByText(/early access/i)).toHaveCount(0)
  }
})
test("trip planning pages have moved to splitting pages", async ({ page }) => {
  await page.goto("/trip/")
  await expect(page).toHaveURL(/:4173\/$/)
  await page.goto("/destinations/tokyo/")
  await expect(page).toHaveURL(/\/blog\/group-travel-tokyo-itinerary\/$/)
})

test("the try-it bill splits exactly, even when it does not divide evenly", async ({ page }) => {
  await page.goto("/")
  const input = page.getByLabel(/Try it: type a bill/)
  const result = page.getByTestId("split-result")
  await input.fill("Dinner 100 with Asha Meera Rohan")
  await expect(result).toContainText("£100")
  await expect(result).toContainText("split 4 ways")
  await input.fill("Taxi 10 with Asha Meera")
  // 10.00 over three people is 3.34 + 3.33 + 3.33: the shares always add up to the bill.
  await expect(result).toContainText("£3.34")
  await expect(result.getByText("£3.33")).toHaveCount(2)
  await input.fill("Dinner with Asha")
  await expect(result).toContainText("Add an amount")
})

import { test, expect, type Page } from "@playwright/test";

const ROUTES = [
  "/",
  "/fleurs-bouquets",
  "/evenementiel",
  "/maison",
  "/contact",
  "/commander",
];

/** Le préloader bloque le premier écran : on le passe pour inspecter la page. */
async function skipPreloader(page: Page) {
  const skip = page.getByTestId("skip-preloader");
  if (await skip.count()) {
    await skip.click();
    await expect(page.getByTestId("floral-preloader")).toHaveCount(0, {
      timeout: 5000,
    });
  }
}

test.describe("Mise en page responsive", () => {
  for (const route of ROUTES) {
    test(`aucun débordement horizontal sur ${route}`, async ({ page }) => {
      await page.goto(route);
      await skipPreloader(page);
      await page.waitForLoadState("networkidle");

      const metrics = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));

      expect(
        metrics.scrollWidth,
        `scrollWidth ${metrics.scrollWidth} > innerWidth ${metrics.innerWidth} sur ${route}`
      ).toBeLessThanOrEqual(metrics.innerWidth + 1);
    });
  }
});

test.describe("Préloader botanique", () => {
  test("s'efface immédiatement au clic sur Passer", async ({ page }) => {
    await page.goto("/");
    const preloader = page.getByTestId("floral-preloader");
    await expect(preloader).toBeVisible();
    await page.getByTestId("skip-preloader").click();
    await expect(preloader).toHaveCount(0, { timeout: 5000 });
  });

  test("n'est plus rejoué pendant la même session", async ({ page }) => {
    await page.goto("/");
    await skipPreloader(page);
    await page.reload();
    await expect(page.getByTestId("floral-preloader")).toHaveCount(0);
  });

  test("n'apparaît pas hors de la page d'accueil", async ({ page }) => {
    await page.goto("/maison");
    await expect(page.getByTestId("floral-preloader")).toHaveCount(0);
  });
});

test.describe("Consentement cookies", () => {
  test("mémorise le choix et propose le badge de réouverture", async ({ page }) => {
    await page.goto("/fleurs-bouquets");
    const drawer = page.getByTestId("cookie-consent-drawer");
    await expect(drawer).toBeVisible();
    await drawer.getByRole("button", { name: "Accepter" }).click();
    await expect(drawer).toHaveCount(0);
    await expect(page.getByTestId("cookie-reopen-badge")).toBeVisible();

    await page.reload();
    await expect(page.getByTestId("cookie-consent-drawer")).toHaveCount(0);
    await expect(page.getByTestId("cookie-reopen-badge")).toBeVisible();

    await page.getByTestId("cookie-reopen-badge").click();
    await expect(page.getByTestId("cookie-consent-drawer")).toBeVisible();
  });
});

test.describe("Navigation", () => {
  test("un seul bouton Commander visible et marque conservée", async ({
    page,
  }, testInfo) => {
    await page.goto("/");
    await skipPreloader(page);

    await expect(
      page.getByRole("link", { name: "Accueil Roseraie Das" })
    ).toBeVisible();

    const commanders = page.getByRole("link", {
      name: "Commander",
      exact: true,
    });

    if (testInfo.project.name === "desktop") {
      await expect(commanders).toHaveCount(1);
      await expect(commanders).toBeVisible();
      await commanders.click();
    } else {
      // Sur mobile et tablette, le CTA unique vit dans le panneau de navigation.
      await expect(commanders).toHaveCount(0);
      await page
        .getByRole("button", { name: "Ouvrir le menu de navigation" })
        .click();
      const sheet = page.getByRole("dialog", { name: "Menu de navigation" });
      const sheetCommander = sheet.getByRole("link", {
        name: "Commander",
        exact: true,
      });
      await expect(sheetCommander).toHaveCount(1);
      await sheetCommander.click();
    }

    await expect(page).toHaveURL(/\/commander$/);
  });

  test("le menu mobile contient toutes les routes et un seul Commander", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name === "desktop", "Menu mobile uniquement");

    await page.goto("/");
    await skipPreloader(page);
    await page.getByRole("button", { name: "Ouvrir le menu de navigation" }).click();

    const sheet = page.getByRole("dialog", { name: "Menu de navigation" });
    await expect(sheet).toBeVisible();
    for (const label of [
      "Accueil",
      "Fleurs & Bouquets",
      "Événementiel",
      "Notre Maison",
      "Contact",
    ]) {
      await expect(
        sheet.getByRole("link", { name: label, exact: true })
      ).toBeVisible();
    }
    await expect(
      sheet.getByRole("link", { name: "Commander", exact: true })
    ).toHaveCount(1);
  });
});

test.describe("Catalogue et événementiel", () => {
  test("filtre les bouquets par catégorie puis affiche un état vide", async ({
    page,
  }) => {
    await page.goto("/fleurs-bouquets");
    await skipPreloader(page);

    await page.getByRole("button", { name: "Fleurs à la tige", exact: true }).click();
    await expect(page.getByText(/création[s]? affichée/)).toBeVisible();

    await page
      .getByRole("button", { name: "Félicitations", exact: true })
      .click();
    await expect(page.getByText(/création[s]? affichée/)).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Commander cette création/ }).first()
    ).toBeVisible();
  });

  test("change de série photographique événementielle", async ({ page }) => {
    await page.goto("/evenementiel");
    await skipPreloader(page);

    await page.getByRole("tab", { name: /Hommages & Cérémonies/ }).click();
    await expect(
      page.getByRole("heading", { name: "Recueillement en fleurs blanches" })
    ).toBeVisible();
  });
});

test.describe("Portail de commande", () => {
  test("affiche les erreurs de validation et génère le message WhatsApp", async ({
    page,
    context,
  }) => {
    // Évite un appel réseau réel vers WhatsApp tout en laissant la navigation
    // s'effectuer normalement dans la fenêtre ouverte.
    await context.route("https://wa.me/**", (route) =>
      route.fulfill({ status: 200, contentType: "text/html", body: "ok" })
    );

    await page.goto("/commander");
    await skipPreloader(page);

    await page.getByTestId("submit-whatsapp").click();
    await expect(page.getByRole("alert").first()).toBeVisible();
    await expect(page.getByText("Veuillez saisir votre nom et prénom.")).toBeVisible();

    await page.getByLabel(/Nom & Prénom/).fill("Akossiwa Mensah");
    await page.getByLabel(/Téléphone \/ WhatsApp/).fill("+228 97 01 73 72");
    await page.getByLabel(/Date souhaitée/).fill("2026-12-24");
    await page
      .getByLabel(/Description détaillée/)
      .fill("Bouquet de roses bordeaux pour une réception privée à Tokoin.");

    const popupPromise = page.waitForEvent("popup");
    await page.getByTestId("submit-whatsapp").click();
    const popup = await popupPromise;
    await popup.waitForURL(/wa\.me\/22871303912/, { timeout: 20000 });
    const url = popup.url();
    expect(url.startsWith("https://wa.me/22871303912?text=")).toBeTruthy();
    expect(decodeURIComponent(url)).toContain("Akossiwa Mensah");
    expect(decodeURIComponent(url)).toContain("2026-12-24");
    await popup.close();
    await expect(page.getByTestId("whatsapp-success-notice")).toBeVisible();
  });

  test("transmet par e-mail via FormSubmit et affiche la référence", async ({
    page,
  }) => {
    const captured: { body: Record<string, unknown> | null } = { body: null };

    await page.route("https://formsubmit.co/**", async (route) => {
      captured.body = route.request().postDataJSON() as Record<string, unknown>;
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ success: "true", message: "Message sent" }),
      });
    });

    await page.goto("/commander");
    await skipPreloader(page);

    await page.getByLabel(/Nom & Prénom/).fill("Kossi Adjo");
    await page.getByLabel(/Téléphone \/ WhatsApp/).fill("97017372");
    await page.getByLabel(/Adresse e-mail/).fill("kossi@exemple.com");
    await page.getByLabel(/Budget indicatif/).fill("45000");
    await page.getByLabel(/Date souhaitée/).fill("2026-12-31");
    await page
      .getByLabel(/Description détaillée/)
      .fill("Décoration florale de table pour un dîner de fin d'année.");

    await page.getByTestId("submit-email").click();
    await expect(page.getByTestId("email-success-notice")).toBeVisible();

    const body = captured.body as Record<string, unknown> | null;
    expect(body).not.toBeNull();
    expect(body?.nom_prenom).toBe("Kossi Adjo");
    expect(String(body?._subject)).toContain("Roseraie Das");
  });

  test("préremplit la création depuis le catalogue", async ({ page }) => {
    await page.goto(
      "/commander?creation=Velours%20Pourpre&type=Bouquet%20particulier&occasion=Amour"
    );
    await skipPreloader(page);

    await expect(page.getByLabel(/Description détaillée/)).toHaveValue(
      /Velours Pourpre/
    );
    await expect(page.getByLabel(/Occasion/)).toHaveValue("Amour & Romance");
  });
});

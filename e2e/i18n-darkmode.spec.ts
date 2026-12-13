import { test, expect, type Page } from "@playwright/test";

// Locale do browser fixa em pt-PT: a app deteta navigator.language no arranque
// e os seletores PT têm de ser determinísticos (o Chromium headless usa en-US).
test.use({ locale: "pt-PT" });

async function selectAudience(page: Page, audience: "criancas" | "jovens" | "adultos") {
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  const button = page
    .getByRole("button", { name: /Crianças|Jovens|Adultos/i })
    .filter({
      hasText:
        audience === "criancas" ? /Crianças/i : audience === "jovens" ? /Jovens/i : /Adultos/i,
    })
    .first();
  // Retry-safe: um clique antes da hidratação React é ignorado — repetir até fechar.
  await expect(async () => {
    await button.click({ timeout: 2000 });
    await expect(dialog).toBeHidden({ timeout: 2000 });
  }).toPass({ timeout: 20000 });
}

/** Abre o popover de Definições (idioma PT/EN/ES + modo escuro + tamanho de texto). */
async function openSettings(page: Page) {
  await page.getByRole("button", { name: /Definições|Settings|Ajustes/i }).click();
}

test.describe("EduSexual PT — i18n (PT/EN/ES) e modo escuro", () => {
  test("modo escuro: alterna a classe <html>, persiste em localStorage e sobrevive a reload", async ({ page }) => {
    await page.goto("/");
    await selectAudience(page, "jovens");

    await openSettings(page);
    const toggle = page.getByRole("button", { name: /Modo (claro|escuro)|Light Mode|Dark Mode/i });
    await expect(toggle).toBeVisible();

    const before = await page.evaluate(() => document.documentElement.classList.contains("dark"));
    await toggle.click();
    const after = await page.evaluate(() => document.documentElement.classList.contains("dark"));
    expect(after).toBe(!before);
    expect(await page.evaluate(() => localStorage.getItem("edusexual-theme"))).toBe(
      after ? "dark" : "light"
    );

    // O tema é reaplicado pelo script do layout antes do paint: reload mantém o modo.
    await page.reload();
    await expect
      .poll(() => page.evaluate(() => document.documentElement.classList.contains("dark")))
      .toBe(after);
  });

  test("i18n EN: muda skip link e hero para inglês e persiste o locale", async ({ page }) => {
    await page.goto("/");
    await selectAudience(page, "jovens");
    await expect(page.getByRole("heading", { name: /Sexualidade sem Tabus/i })).toBeVisible();

    await openSettings(page);
    await page.getByRole("button", { name: "EN", exact: true }).click();

    await expect(page.getByRole("link", { name: /Skip to main content/i })).toBeAttached();
    await expect(page.getByRole("heading", { name: /Sexuality Without Taboos/i })).toBeVisible();
    expect(await page.evaluate(() => localStorage.getItem("edusexual-locale"))).toBe("en");

    // Reload mantém o inglês (localStorage tem prioridade sobre o idioma do browser).
    await page.reload();
    await expect(page.getByRole("heading", { name: /Sexuality Without Taboos/i })).toBeVisible();
  });

  test("i18n ES: muda para espanhol e volta para português", async ({ page }) => {
    await page.goto("/");
    await selectAudience(page, "jovens");

    await openSettings(page);
    await page.getByRole("button", { name: "ES", exact: true }).click();

    await expect(page.getByRole("link", { name: /Saltar al contenido principal/i })).toBeAttached();
    await expect(page.getByRole("heading", { name: /Sexualidad Sin Tabúes/i })).toBeVisible();
    expect(await page.evaluate(() => localStorage.getItem("edusexual-locale"))).toBe("es");

    await page.getByRole("button", { name: "PT", exact: true }).click();
    await expect(page.getByRole("heading", { name: /Sexualidade sem Tabus/i })).toBeVisible();
    expect(await page.evaluate(() => localStorage.getItem("edusexual-locale"))).toBe("pt");
  });

  test("hub Linhas & Direitos: contactos tel:, pesquisa e secção de direitos SNS", async ({ page }) => {
    await page.goto("/");
    await selectAudience(page, "jovens");

    await page.locator("#tab-direitos").click();
    await expect(page.getByRole("heading", { name: /Linhas & Direitos/i })).toBeVisible();

    // Banners de emergência com links de chamada direta.
    await expect(page.getByRole("link", { name: /Ligar 112/i })).toHaveAttribute("href", "tel:112");
    await expect(page.getByRole("link", { name: /Ligar SNS 24/i })).toHaveAttribute("href", "tel:808242424");

    // Pesquisa sem resultados -> estado vazio acessível (role=status).
    const search = page.getByLabel(/Pesquisar contacto ou direito/i);
    await expect(search).toBeVisible();
    await search.fill("zzzznadaencontrado");
    await expect(page.getByRole("status")).toContainText(/Nenhum contacto encontrado/i);

    // Pesquisa por número encontra a linha certa.
    await search.fill("116 111");
    await expect(page.getByText(/SOS Criança/i)).toBeVisible();

    // Secção "Direitos no SNS" (com a pesquisa limpa, senão o filtro esvazia a lista).
    await search.fill("");
    await page.getByRole("button", { name: /Direitos no SNS/i }).click();
    await expect(page.getByText(/Acesso Gratuito e Universal ao Planeamento Familiar/i)).toBeVisible();
  });
});

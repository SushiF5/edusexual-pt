import { test, expect, type Page } from "@playwright/test";

// Locale fixa pt-PT: seletores PT determinísticos (Chromium headless usa en-US).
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
  // Retry-safe: clique antes da hidratação React é ignorado — repetir até fechar.
  await expect(async () => {
    await button.click({ timeout: 2000 });
    await expect(dialog).toBeHidden({ timeout: 2000 });
  }).toPass({ timeout: 20000 });
}

async function openTab(page: Page, tabId: "home" | "podcast" | "recursos" | "quiz" | "faq" | "duvidas") {
  await page.locator(`#tab-${tabId}`).click();
  await expect(page.locator("#main-content")).toBeVisible();
}

test.describe("EduSexual PT — PDF download E2E", () => {
  test("o endpoint /api/pdf devolve um PDF válido (Content-Type + %PDF)", async ({ page }) => {
    await page.goto("/");
    await selectAudience(page, "jovens");
    await openTab(page, "recursos");

    // Abre o primeiro guia para expor o link "Download PDF" (que aponta para /api/pdf).
    const firstGuide = page.getByRole("button", { name: /Abrir guia/i }).first();
    await expect(firstGuide).toBeVisible();
    await firstGuide.click();

    const downloadLink = page.getByRole("link", { name: /Download PDF/i });
    await expect(downloadLink).toBeVisible();

    const href = await downloadLink.getAttribute("href");
    expect(href).toMatch(/^\/api\/pdf\?id=.+/);

    // Valida a resposta real da API de geração de PDF.
    const response = await page.request.get(href!);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/pdf");

    const contentDisposition = response.headers()["content-disposition"] ?? "";
    expect(contentDisposition).toMatch(/filename="[^"]*\.pdf"/);

    const buffer = await response.body();
    const header = buffer.subarray(0, 5).toString("latin1");
    expect(header).toBe("%PDF-");
  });

  test("o download do PDF é acionado pelo link Download PDF", async ({ page }) => {
    await page.goto("/");
    await selectAudience(page, "jovens");
    await openTab(page, "recursos");

    const firstGuide = page.getByRole("button", { name: /Abrir guia/i }).first();
    await firstGuide.click();

    const downloadLink = page.getByRole("link", { name: /Download PDF/i });
    await expect(downloadLink).toBeVisible();

    const [download] = await Promise.all([
      page.waitForEvent("download"),
      downloadLink.click(),
    ]);

    expect(download.suggestedFilename()).toMatch(/\.pdf$/);
    const stream = await download.createReadStream();
    expect(stream).not.toBeNull();
  });
});

import { expect, test } from "@playwright/test";

test("event registration appears on My Page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /Open Stage: Summer Signals/i }).click();
  await page.getByRole("button", { name: "Join event" }).click();
  await page.getByRole("button", { name: "Confirm registration" }).click();
  await page.getByRole("button", { name: "Done" }).click();
  await page.getByRole("link", { name: "My page" }).click();
  await expect(page.getByText("Open Stage: Summer Signals")).toBeVisible();
});

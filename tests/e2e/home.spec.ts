import { expect, test } from "@playwright/test";

test("home renders executive HireMind experience", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Today’s hiring workbench" })).toBeVisible();
  await expect(page.getByText("Candidate operating list")).toBeVisible();
  await expect(page.getByText("Agent activity")).toBeVisible();
});

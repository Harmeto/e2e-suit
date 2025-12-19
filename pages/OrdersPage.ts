// pages/OrdersPage.ts
import { Page, expect } from "@playwright/test";

export class OrdersPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto("/orders");
  }

  async createOrder() {
    await this.page.getByTestId("new-order").click();
    await this.page.getByTestId("confirm-order").click();
  }

  async shouldSeeSuccess() {
    await expect(this.page.getByText("Pedido creado")).toBeVisible();
  }
}

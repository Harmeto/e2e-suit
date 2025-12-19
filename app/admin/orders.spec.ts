// apps/admin/orders.spec.ts
import { test } from "@playwright/test";
import { OrdersPage } from "../../pages/OrdersPage";

test("Admin puede crear pedido", async ({ page }) => {
  const orders = new OrdersPage(page);

  await orders.open();
  await orders.createOrder();
  await orders.shouldSeeSuccess();
});

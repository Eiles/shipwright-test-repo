import { Router } from "express";
import { items, purchases } from "./data";
import dashboardRouter from "./dashboard";

const router = Router();

router.get("/health", (_req, res) => {
  res.json({ data: { status: "ok" } });
});

router.get("/items", (_req, res) => {
  res.json({ data: items });
});

router.post("/purchases", (req, res) => {
  const { itemId } = req.body;
  const item = items.find((i) => i.id === itemId);

  if (!item) {
    res.status(404).json({ error: "Item not found" });
    return;
  }

  const purchase = {
    id: purchases.length + 1,
    itemId: item.id,
    itemName: item.name,
    price: item.price,
    purchasedAt: new Date(),
  };

  purchases.push(purchase);
  res.status(201).json({ data: purchase });
});

router.use(dashboardRouter);

export default router;

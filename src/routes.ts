import { Router } from "express";

const router = Router();

router.get("/health", (_req, res) => {
  res.json({ data: { status: "ok" } });
});

router.get("/items", (_req, res) => {
  res.json({ data: [
    { id: 1, name: "Widget", price: 9.99 },
    { id: 2, name: "Gadget", price: 24.99 },
  ]});
});

export default router;

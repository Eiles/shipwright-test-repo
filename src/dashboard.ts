import { Router } from "express";
import { purchases } from "./data";

const router = Router();

router.get("/dashboard", (_req, res) => {
  const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const recentPurchases = purchases.filter((p) => p.purchasedAt >= oneWeekAgo);
  const totalSpent = recentPurchases.reduce((sum, p) => sum + p.price, 0);

  res.json({
    data: {
      purchases: recentPurchases,
      totalSpent: Math.round(totalSpent * 100) / 100,
      itemCount: recentPurchases.length,
    },
  });
});

export default router;

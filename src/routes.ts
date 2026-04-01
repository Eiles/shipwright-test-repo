import { Router } from "express";
import { items, Item } from "./items";

const router = Router();

router.get("/health", (_req, res) => {
  res.json({ data: { status: "ok" } });
});

router.get("/items", (req, res) => {
  const { name, minPrice, maxPrice, sortBy, order, page, limit } = req.query;

  // Validate pagination params
  const pageNum = page !== undefined ? Number(page) : 1;
  const limitNum = limit !== undefined ? Number(limit) : 10;

  if (!Number.isInteger(pageNum) || pageNum < 1) {
    res.status(400).json({ error: "page must be a positive integer" });
    return;
  }
  if (!Number.isInteger(limitNum) || limitNum < 1) {
    res.status(400).json({ error: "limit must be a positive integer" });
    return;
  }

  // Validate sortBy
  const allowedSortFields: (keyof Item)[] = ["id", "name", "price"];
  const sortField = (sortBy as string) || "id";
  if (!allowedSortFields.includes(sortField as keyof Item)) {
    res.status(400).json({ error: "sortBy must be one of: id, name, price" });
    return;
  }

  // Validate order
  const sortOrder = (order as string) || "asc";
  if (sortOrder !== "asc" && sortOrder !== "desc") {
    res.status(400).json({ error: "order must be asc or desc" });
    return;
  }

  // Validate price params
  const minPriceNum = minPrice !== undefined ? Number(minPrice) : undefined;
  const maxPriceNum = maxPrice !== undefined ? Number(maxPrice) : undefined;

  if (minPriceNum !== undefined && (isNaN(minPriceNum) || minPriceNum < 0)) {
    res.status(400).json({ error: "minPrice must be a non-negative number" });
    return;
  }
  if (maxPriceNum !== undefined && (isNaN(maxPriceNum) || maxPriceNum < 0)) {
    res.status(400).json({ error: "maxPrice must be a non-negative number" });
    return;
  }

  // Filter
  let result = items.filter((item) => {
    if (name && !item.name.toLowerCase().includes((name as string).toLowerCase())) {
      return false;
    }
    if (minPriceNum !== undefined && item.price < minPriceNum) {
      return false;
    }
    if (maxPriceNum !== undefined && item.price > maxPriceNum) {
      return false;
    }
    return true;
  });

  // Sort
  result = result.sort((a, b) => {
    const key = sortField as keyof Item;
    if (a[key] < b[key]) return sortOrder === "asc" ? -1 : 1;
    if (a[key] > b[key]) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  // Pagination
  const total = result.length;
  const start = (pageNum - 1) * limitNum;
  const paginatedItems = result.slice(start, start + limitNum);

  res.json({ data: { items: paginatedItems, total, page: pageNum, limit: limitNum } });
});

export default router;

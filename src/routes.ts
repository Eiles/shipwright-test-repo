import { Router, Request } from "express";

interface Item {
  id: number;
  name: string;
  price: number;
  category: string;
  createdAt: string;
}

const items: Item[] = [
  { id: 1, name: "Widget", price: 9.99, category: "electronics", createdAt: "2026-01-15T10:00:00Z" },
  { id: 2, name: "Gadget", price: 24.99, category: "electronics", createdAt: "2026-02-01T12:00:00Z" },
  { id: 3, name: "Thingamajig", price: 4.99, category: "accessories", createdAt: "2026-02-10T08:30:00Z" },
  { id: 4, name: "Doohickey", price: 14.99, category: "tools", createdAt: "2026-03-01T09:00:00Z" },
  { id: 5, name: "Whatchamacallit", price: 49.99, category: "electronics", createdAt: "2026-03-10T14:00:00Z" },
  { id: 6, name: "Gizmo", price: 19.99, category: "tools", createdAt: "2026-03-15T11:00:00Z" },
];

const router = Router();

router.get("/health", (_req, res) => {
  res.json({ data: { status: "ok" } });
});

interface ItemsQuery {
  name?: string;
  category?: string;
  minPrice?: string;
  maxPrice?: string;
  sortBy?: string;
  order?: string;
  page?: string;
  limit?: string;
}

router.get("/items", (req: Request<{}, {}, {}, ItemsQuery>, res) => {
  let result = [...items];

  // Filtering: name (case-insensitive substring)
  if (req.query.name) {
    const nameFilter = req.query.name.toLowerCase();
    result = result.filter((item) => item.name.toLowerCase().includes(nameFilter));
  }

  // Filtering: category (exact match)
  if (req.query.category) {
    result = result.filter((item) => item.category === req.query.category);
  }

  // Filtering: minPrice
  if (req.query.minPrice) {
    const min = parseFloat(req.query.minPrice);
    if (isNaN(min)) {
      res.status(400).json({ error: "minPrice must be a number" });
      return;
    }
    result = result.filter((item) => item.price >= min);
  }

  // Filtering: maxPrice
  if (req.query.maxPrice) {
    const max = parseFloat(req.query.maxPrice);
    if (isNaN(max)) {
      res.status(400).json({ error: "maxPrice must be a number" });
      return;
    }
    result = result.filter((item) => item.price <= max);
  }

  // Sorting
  const validSortFields = ["name", "price", "category", "createdAt"];
  const sortBy = req.query.sortBy;
  if (sortBy) {
    if (!validSortFields.includes(sortBy)) {
      res.status(400).json({ error: `sortBy must be one of: ${validSortFields.join(", ")}` });
      return;
    }
    const order = req.query.order === "desc" ? -1 : 1;
    result.sort((a, b) => {
      const aVal = a[sortBy as keyof Item];
      const bVal = b[sortBy as keyof Item];
      if (aVal < bVal) return -1 * order;
      if (aVal > bVal) return 1 * order;
      return 0;
    });
  }

  // Pagination
  const page = Math.max(1, parseInt(req.query.page || "1", 10) || 1);
  const limit = Math.max(1, Math.min(100, parseInt(req.query.limit || "10", 10) || 10));
  const total = result.length;
  const totalPages = Math.ceil(total / limit);
  const start = (page - 1) * limit;
  result = result.slice(start, start + limit);

  res.json({
    data: result,
    pagination: { page, limit, total, totalPages },
  });
});

router.get("/items/search", (req: Request<{}, {}, {}, { q?: string }>, res) => {
  const q = req.query.q;
  if (!q) {
    res.status(400).json({ error: "q query parameter is required" });
    return;
  }

  const query = q.toLowerCase();
  const result = items.filter(
    (item) =>
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query)
  );

  res.json({ data: result });
});

export default router;

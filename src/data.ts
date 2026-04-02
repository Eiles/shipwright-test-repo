export interface Item {
  id: number;
  name: string;
  price: number;
}

export interface Purchase {
  id: number;
  itemId: number;
  itemName: string;
  price: number;
  purchasedAt: Date;
}

export const items: Item[] = [
  { id: 1, name: "Widget", price: 9.99 },
  { id: 2, name: "Gadget", price: 24.99 },
];

const now = new Date();
const day = 24 * 60 * 60 * 1000;

export const purchases: Purchase[] = [
  { id: 1, itemId: 1, itemName: "Widget", price: 9.99, purchasedAt: new Date(now.getTime() - 1 * day) },
  { id: 2, itemId: 2, itemName: "Gadget", price: 24.99, purchasedAt: new Date(now.getTime() - 2 * day) },
  { id: 3, itemId: 1, itemName: "Widget", price: 9.99, purchasedAt: new Date(now.getTime() - 3 * day) },
  { id: 4, itemId: 2, itemName: "Gadget", price: 24.99, purchasedAt: new Date(now.getTime() - 5 * day) },
  { id: 5, itemId: 1, itemName: "Widget", price: 9.99, purchasedAt: new Date(now.getTime() - 6 * day) },
  { id: 6, itemId: 2, itemName: "Gadget", price: 24.99, purchasedAt: new Date(now.getTime() - 10 * day) },
  { id: 7, itemId: 1, itemName: "Widget", price: 9.99, purchasedAt: new Date(now.getTime() - 12 * day) },
];

import type { NavItem } from "@/components/shell/nav";

/**
 * The end-to-end workflow shown in the Help guide (bottom-left button).
 * Steps are in the order a new business would naturally do them.
 */

export interface GuideStep {
  id: string;
  title: string;
  /** One line: why this step matters. */
  summary: string;
  /** Screen to open for this step. */
  href: string;
  linkLabel: string;
  /** Hidden-able module this step depends on; when it's off the guide says how to turn it on. */
  module?: NavItem["module"];
  /** Optional steps can be skipped by businesses that don't need them. */
  optional?: boolean;
  /** What to do, in order. */
  how: string[];
  /** How this step changes stock, if it does. */
  stock?: string;
}

export interface GuideStage {
  title: string;
  description: string;
  steps: GuideStep[];
}

export const GUIDE_STAGES: GuideStage[] = [
  {
    title: "Set up",
    description: "Do these once when you start.",
    steps: [
      {
        id: "setup",
        title: "Set up your business",
        summary: "Tell Velqora how your business works.",
        href: "/settings",
        linkLabel: "Open Settings",
        how: [
          "Check your business details, currency and tax.",
          "Under Features, turn off anything you don't use (for example Production if you don't make your own products).",
          "Under Inventory & sales, choose when an order counts as a sale — Confirmed is the default.",
          "Not sure yet? Load demo data to explore, then delete it in one click.",
        ],
      },
      {
        id: "items",
        title: "Add your items",
        summary: "Everything else in the app picks from this list.",
        href: "/catalog",
        linkLabel: "Open Products & Services",
        how: [
          "Add your raw materials as type Material (wax, wicks, fragrance oil, jars…).",
          "Add what you sell as type Product, or Service for work with no stock.",
          "Turn on Track stock for anything you want to count, and add variants for sizes, colours or scents.",
          "Already have stock? Enter it as opening stock when you create the item.",
        ],
        stock: "Opening stock adds what you already have on hand.",
      },
      {
        id: "suppliers",
        title: "Add suppliers",
        summary: "Who you buy materials and stock from.",
        href: "/suppliers",
        linkLabel: "Open Suppliers",
        module: "module_suppliers",
        optional: true,
        how: ["Click Add supplier and save their contact details."],
      },
      {
        id: "customers",
        title: "Add customers",
        summary: "Who buys from you, so you can track what they owe.",
        href: "/customers",
        linkLabel: "Open Customers",
        module: "module_customers",
        optional: true,
        how: ["Click Add customer, or add them later while creating an order. Walk-in sales don't need a customer."],
      },
    ],
  },
  {
    title: "Buy & make",
    description: "Get materials in and turn them into products.",
    steps: [
      {
        id: "buy",
        title: "Buy materials",
        summary: "Record purchases so stock and costs are correct.",
        href: "/purchases",
        linkLabel: "Open Purchases",
        module: "module_purchases",
        how: [
          "Click New purchase, choose the supplier and add the items with prices excluding tax.",
          "Add freight or other charges — they're spread across the items to give the real (landed) cost.",
          "Save as ordered while you wait for delivery. Nothing is added to stock yet.",
          "When it arrives, open the purchase and click Receive stock (or use Save & receive all if it's already here). Partial deliveries are fine.",
          "Record the payment you made to the supplier from the purchase page.",
        ],
        stock: "Stock goes UP when you receive a purchase, at its landed cost.",
      },
      {
        id: "recipes",
        title: "Create recipes",
        summary: "Say what goes into each product you make.",
        href: "/production/recipes",
        linkLabel: "Open Recipes",
        module: "module_production",
        optional: true,
        how: [
          "Click New recipe and choose the finished product.",
          "Set the yield — how many units one run makes.",
          "Add each material and the quantity needed for that yield, plus an optional wastage %.",
          "Check the estimated cost per unit and use it to set your selling price.",
        ],
        stock: "Recipes never change stock on their own.",
      },
      {
        id: "produce",
        title: "Make a batch",
        summary: "Turn materials into finished products.",
        href: "/production",
        linkLabel: "Open Production",
        module: "module_production",
        optional: true,
        how: [
          "Click Plan batch, pick the recipe(s) and how many units to make.",
          "Open the batch and click Start when you begin (optional — stock still doesn't change).",
          "When you're done, click Complete batch and enter how many you actually made and any wastage.",
        ],
        stock: "Completing a batch takes materials DOWN and adds finished products UP, at their real cost.",
      },
      {
        id: "stock",
        title: "Keep stock accurate",
        summary: "Check levels and fix differences.",
        href: "/inventory",
        linkLabel: "Open Inventory",
        module: "module_inventory",
        how: [
          "Check what you have and what it's worth.",
          "Set a minimum on important items so you're warned when they run low.",
          "After a physical count, use Adjust stock to correct the number.",
          "Record wastage for anything damaged, spilled or expired.",
          "If a number looks wrong, Stock history shows every movement and its reason.",
        ],
        stock: "Adjustments move stock UP or DOWN; wastage takes it DOWN.",
      },
    ],
  },
  {
    title: "Sell",
    description: "Price your products, take orders and get paid.",
    steps: [
      {
        id: "pricing",
        title: "Set up offers",
        summary: "Pack discounts that apply on their own.",
        href: "/offers",
        linkLabel: "Open Offers",
        optional: true,
        how: ["Click New offer to create pack discounts on MRP, e.g. “Pack of 2 – 28% off”. They apply automatically to new orders."],
      },
      {
        id: "sell",
        title: "Take orders",
        summary: "Record every sale from draft to delivered.",
        href: "/orders",
        linkLabel: "Open Orders & Sales",
        how: [
          "Click New order, pick the customer (or walk-in) and add items. Prices and offers fill in for you.",
          "Add discounts, shipping or extra charges if needed.",
          "Save as draft for quotes, or confirm the order.",
          "Move it along: Confirm → Processing → Ready → Shipped → Delivered.",
          "Made a mistake? Cancel or return the order and its stock goes back.",
        ],
        stock: "Stock goes DOWN when the order reaches the status set in Settings (Confirmed by default). That's also when it counts as a sale.",
      },
      {
        id: "payments",
        title: "Record payments",
        summary: "Track who has paid and who still owes you.",
        href: "/payments",
        linkLabel: "Open Payments",
        how: [
          "Open the order and click Record payment. Part-payments are fine — the order shows Partial until it's paid in full.",
          "Record a refund if you give money back.",
          "The Payments screen lists all money in and out.",
        ],
      },
    ],
  },
  {
    title: "Track",
    description: "Know where the money goes and how you're doing.",
    steps: [
      {
        id: "expenses",
        title: "Record expenses",
        summary: "Running costs that aren't stock.",
        href: "/expenses",
        linkLabel: "Open Expenses",
        module: "module_expenses",
        optional: true,
        how: [
          "Click Record expense for rent, ads, electricity, software, courier fees and so on.",
          "Don't enter materials here — those are purchases.",
        ],
      },
      {
        id: "reports",
        title: "Check your numbers",
        summary: "See sales, profit and stock value.",
        href: "/reports",
        linkLabel: "Open Reports",
        how: [
          "The Dashboard gives a quick summary for any period.",
          "Reports → Profit & loss shows revenue, cost of goods, expenses and estimated profit.",
          "Export any report to CSV/Excel or print it to PDF.",
        ],
      },
    ],
  },
];

/** Every way stock can change, for the quick reference at the end of the guide. */
export const STOCK_RULES: { up: string[]; down: string[] } = {
  up: [
    "Opening stock on a new item",
    "Receiving a purchase",
    "Completing a batch (finished products)",
    "Cancelling or returning a sold order",
    "Adjusting stock up",
  ],
  down: [
    "An order reaching the “counts as a sale” status",
    "Completing a batch (materials used)",
    "Recording wastage",
    "Adjusting stock down",
  ],
};

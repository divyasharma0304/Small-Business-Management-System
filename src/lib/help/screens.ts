/**
 * Plain-language help for every screen in the app.
 *
 * Shown by the (i) button next to each page title (see `ScreenInfo`).
 * Screens are matched by pathname, so new pages get help by adding an entry here —
 * no change to the page itself is needed. Keep entries ordered: specific routes
 * (e.g. `/catalog/new`) must come before dynamic ones (e.g. `/catalog/[id]`).
 */

export interface ScreenHelp {
  /** Route pattern. `[param]` matches one path segment. */
  pattern: string;
  title: string;
  /** What this screen is for, in one or two sentences. */
  purpose: string;
  /** What the user can do here. */
  actions: { label: string; detail: string }[];
  /** Short, practical notes worth knowing. */
  tips?: string[];
  /** Which step of the full guide this screen belongs to (matches `GUIDE_STEPS[].id`). */
  guideStep?: string;
}

export const SCREEN_HELP: ScreenHelp[] = [
  {
    pattern: "/dashboard",
    title: "Dashboard",
    purpose: "A quick picture of how the business is doing for the selected period: sales, profit, money still owed and stock that is running low.",
    actions: [
      { label: "Change the period", detail: "Use the date range picker to see this month, last month, this year or any custom dates." },
      { label: "Jump to details", detail: "Click a card or a “View all” link to open the orders, payments or stock behind a number." },
    ],
    tips: [
      "Every figure comes from what you have recorded — orders, purchases, production, expenses and payments.",
      "Profit here is an estimate for you as the owner, not official accounts.",
    ],
    guideStep: "reports",
  },

  // ---- Sell -------------------------------------------------------------------
  {
    pattern: "/orders/new",
    title: "New order",
    purpose: "Record a sale to a customer: what they're buying, at what price, with any discounts, tax and shipping.",
    actions: [
      { label: "Pick the customer", detail: "Choose an existing customer, or leave it as a walk-in sale." },
      { label: "Add items", detail: "Add products or services and their quantities. Prices, MRP and matching offers fill in automatically." },
      { label: "Adjust the total", detail: "Add line discounts, an order discount, shipping or extra charges (packaging, custom design…)." },
      { label: "Save as draft", detail: "Keeps the order without touching stock or sales — good for quotes or unconfirmed orders." },
      { label: "Confirm", detail: "Moves the order forward. Depending on Settings, this may deduct stock and record the sale right away." },
    ],
    tips: ["Payments are recorded after saving, from the order's own page."],
    guideStep: "sell",
  },
  {
    pattern: "/orders/[id]/edit",
    title: "Edit order",
    purpose: "Change the details of an existing order.",
    actions: [
      { label: "Change lines, prices or charges", detail: "Edit anything on the order, then click “Save changes”." },
    ],
    tips: [
      "If the order was already recorded as a sale, its stock is put back first, your changes are saved, and the sale is recorded again — all in one step.",
    ],
    guideStep: "sell",
  },
  {
    pattern: "/orders/[id]",
    title: "Order details",
    purpose: "Everything about one order: its items, totals, status, payments and history.",
    actions: [
      { label: "Move it forward", detail: "Confirm → Processing → Ready → Shipped → Delivered. Each button tells you whether it will deduct stock and record the sale." },
      { label: "Record payment", detail: "Log money the customer has paid. The order shows Unpaid, Partial or Paid." },
      { label: "Refund", detail: "Record money you have given back." },
      { label: "Cancel or return", detail: "Puts any deducted stock back at its original cost and removes the order from sales." },
      { label: "Print / PDF, Edit, Delete", detail: "Print an invoice-style copy, or correct the order." },
    ],
    guideStep: "sell",
  },
  {
    pattern: "/orders",
    title: "Orders & Sales",
    purpose: "All your orders in one list. This is where sales are created and tracked from draft to delivered.",
    actions: [
      { label: "New order", detail: "Start a new sale." },
      { label: "Search, filter and sort", detail: "Find orders by number, customer, status, payment status or date." },
      { label: "Open an order", detail: "Click a row to change its status, record a payment, print or edit it." },
    ],
    tips: [
      "An order only counts as a sale (and only takes stock) once it reaches the status chosen in Settings → Inventory & sales.",
      "Drafts never change stock or profit.",
    ],
    guideStep: "sell",
  },
  {
    pattern: "/customers/[id]",
    title: "Customer details",
    purpose: "One customer's contact details, their orders and how much they still owe.",
    actions: [
      { label: "Edit details", detail: "Update their name, phone, email or address." },
      { label: "See their orders", detail: "Open any order to record a payment or change its status." },
    ],
    guideStep: "customers",
  },
  {
    pattern: "/customers",
    title: "Customers",
    purpose: "The people and businesses who buy from you, and who still owes you money.",
    actions: [
      { label: "Add customer", detail: "Save someone's details so you can pick them on orders." },
      { label: "Open a customer", detail: "See their order history and outstanding balance." },
    ],
    tips: ["Deleting a customer with orders keeps the orders — they become walk-in sales."],
    guideStep: "customers",
  },
  {
    pattern: "/payments",
    title: "Payments",
    purpose: "The cash view: money received from customers and money paid to suppliers.",
    actions: [
      { label: "Payment received", detail: "Record money coming in from a customer." },
      { label: "Payment made", detail: "Record money you paid to a supplier." },
      { label: "Edit or delete", detail: "Fix a payment entered by mistake." },
    ],
    tips: [
      "For an order, it's easiest to record the payment from the order's own page so it's linked automatically.",
      "Profit is based on sales, not on cash received — this screen shows the cash side.",
    ],
    guideStep: "payments",
  },
  {
    pattern: "/offers",
    title: "Offers",
    purpose: "Pack discounts on MRP — for example “Pack of 2 – 28% off” — that apply automatically when you build an order.",
    actions: [
      { label: "New offer", detail: "Choose the pack size and the discount off MRP." },
      { label: "Edit or turn off", detail: "Change an offer or stop it applying to new orders." },
    ],
    tips: ["Offers only affect new orders. Orders you already saved keep their prices."],
    guideStep: "pricing",
  },

  // ---- Stock ------------------------------------------------------------------
  {
    pattern: "/catalog/new",
    title: "Add item",
    purpose: "Create something you sell or use: a product, a service or a raw material.",
    actions: [
      { label: "Choose the type", detail: "Material = what you buy and use up (wax, fabric, flour). Product = what you sell. Service = work you sell with no stock." },
      { label: "Fill in the basics", detail: "Name, category, unit and tax rate." },
      { label: "Track stock", detail: "Turn on to keep a running count with a full history of every movement." },
      { label: "Add variants", detail: "Use for sizes, colours, scents… — each gets its own SKU, price and stock." },
      { label: "Set prices and cost", detail: "Selling price, MRP and how cost is worked out: typed in, built from cost parts, or taken from a recipe." },
      { label: "Opening stock", detail: "Enter how much you already have on hand today." },
    ],
    guideStep: "items",
  },
  {
    pattern: "/catalog/categories",
    title: "Categories",
    purpose: "Groups for your items, such as Candles, Gift sets or Raw materials. They make lists and reports easier to read.",
    actions: [
      { label: "Add, rename or delete", detail: "Manage your own list — nothing is predefined." },
    ],
    guideStep: "items",
  },
  {
    pattern: "/catalog/[id]/edit",
    title: "Edit item",
    purpose: "Change an item's details, prices, variants or cost.",
    actions: [{ label: "Update and save", detail: "Price and cost changes apply from now on. Past orders keep the prices they were saved with." }],
    guideStep: "items",
  },
  {
    pattern: "/catalog/[id]",
    title: "Item details",
    purpose: "Everything about one item: prices, cost, variants and current stock.",
    actions: [
      { label: "Edit", detail: "Change details, prices or variants." },
      { label: "Make active / inactive", detail: "Inactive items are hidden from new orders and purchases but keep their history." },
      { label: "Adjust stock / stock history", detail: "Correct a variant's stock, or open its full movement history." },
    ],
    guideStep: "items",
  },
  {
    pattern: "/catalog",
    title: "Products & Services",
    purpose: "Your master list of everything you sell and everything you use to make it. Start here — every other screen picks items from this list.",
    actions: [
      { label: "Add item", detail: "Create a product, service or material." },
      { label: "Categories", detail: "Group items for easier browsing and reports." },
      { label: "Search and filter", detail: "Find items by name, SKU, type or category." },
    ],
    tips: ["Set up your materials first if you make your own products — recipes are built from them."],
    guideStep: "items",
  },
  {
    pattern: "/inventory/history",
    title: "Stock history",
    purpose: "Every stock movement in the business, with its reason, quantity and value.",
    actions: [
      { label: "Filter", detail: "Narrow down by item, movement type or date." },
      { label: "Open the source", detail: "Jump to the order, purchase or batch that caused a movement." },
    ],
    tips: ["Stock never changes silently — if a number looks wrong, the reason is in this list."],
    guideStep: "stock",
  },
  {
    pattern: "/inventory/wastage",
    title: "Wastage",
    purpose: "Stock that was damaged, spilled, expired or otherwise lost.",
    actions: [
      { label: "Record wastage", detail: "Take lost stock out, with a reason and date." },
      { label: "Delete an entry", detail: "Puts the stock back if it was entered by mistake." },
    ],
    tips: ["Wastage from production batches appears here too, but its cost is included in the finished product's cost."],
    guideStep: "stock",
  },
  {
    pattern: "/inventory/[variantId]",
    title: "Item stock",
    purpose: "Current stock of one item and every movement in and out of it.",
    actions: [
      { label: "Adjust stock", detail: "Correct the count after a physical check." },
      { label: "Undo", detail: "Reverse a manual adjustment or opening stock — both entries stay visible." },
      { label: "View item", detail: "Open the item in Products & Services to change its details or prices." },
    ],
    guideStep: "stock",
  },
  {
    pattern: "/inventory",
    title: "Inventory",
    purpose: "How much of each item you have right now and what it's worth (at average cost).",
    actions: [
      { label: "Adjust stock", detail: "Use the sliders icon on a row to add or remove stock to match a physical count." },
      { label: "Stock levels", detail: "Use the warning icon on a row to set the minimum (low-stock alert) and maximum." },
      { label: "Record wastage", detail: "Take out damaged, expired or lost stock." },
      { label: "Stock history", detail: "See every movement and why it happened." },
      { label: "Open an item", detail: "See that item's full movement history." },
    ],
    tips: [
      "Stock goes up when you receive a purchase or complete a production batch, and down when an order is recorded as a sale.",
      "Items at or below their minimum are flagged as low stock here, on the dashboard and in the sidebar.",
    ],
    guideStep: "stock",
  },
  {
    pattern: "/production/recipes/new",
    title: "New recipe",
    purpose: "Write down what it takes to make a product: which materials and how much of each.",
    actions: [
      { label: "Choose the product", detail: "The finished item this recipe makes." },
      { label: "Set the yield", detail: "How many units one run of the recipe makes." },
      { label: "Add components", detail: "Each material and the quantity needed for that yield, with an optional wastage %." },
    ],
    tips: ["The estimated cost uses the highest price you've known for each material, so it never looks cheaper than it really is."],
    guideStep: "recipes",
  },
  {
    pattern: "/production/recipes/[id]",
    title: "Recipe details",
    purpose: "One recipe's materials, quantities and estimated cost per unit.",
    actions: [
      { label: "Edit", detail: "Change components, quantities, yield or wastage %." },
      { label: "Delete", detail: "Remove a recipe you no longer use. Past batches are not affected." },
    ],
    guideStep: "recipes",
  },
  {
    pattern: "/production/recipes",
    title: "Recipes",
    purpose: "Your recipes (bills of materials). Each one lists what goes into a product, so batches know what to take out of stock.",
    actions: [
      { label: "New recipe", detail: "Create a recipe for a product." },
      { label: "Open a recipe", detail: "See or change its components and estimated cost." },
    ],
    tips: ["A recipe on its own never changes stock. Stock only moves when you complete a batch."],
    guideStep: "recipes",
  },
  {
    pattern: "/production/batches/[id]",
    title: "Batch details",
    purpose: "One production run: what you planned to make, the materials it needs, and its final cost.",
    actions: [
      { label: "Start", detail: "Mark the batch as in progress. Stock does not change yet." },
      { label: "Complete batch", detail: "Enter what you actually made and any wastage. Materials are taken out and finished goods are added to stock at their real cost." },
      { label: "Cancel", detail: "Stop a batch you won't make. No stock changes." },
      { label: "Delete", detail: "Remove a batch. Deleting a completed one returns its materials and removes the finished goods." },
    ],
    guideStep: "produce",
  },
  {
    pattern: "/production",
    title: "Production",
    purpose: "Turn materials into finished goods. Plan a batch from your recipes, then complete it to update stock.",
    actions: [
      { label: "Plan batch", detail: "Pick one or more recipes and how many units to make." },
      { label: "Recipes (BOM) tab", detail: "Create or edit the recipes batches are built from." },
      { label: "Open a batch", detail: "Start it, complete it or check its cost." },
    ],
    tips: ["Planned and in-progress batches don't touch stock — only completing a batch does."],
    guideStep: "produce",
  },

  // ---- Buy & spend ------------------------------------------------------------
  {
    pattern: "/purchases/new",
    title: "New purchase",
    purpose: "Record what you bought (or are ordering) from a supplier.",
    actions: [
      { label: "Pick the supplier", detail: "Choose who you're buying from." },
      { label: "Add items", detail: "Materials or products, with quantity and price excluding tax, as on the supplier's invoice." },
      { label: "Add charges", detail: "Freight and other costs are spread across the items to give the real (landed) cost." },
      { label: "Save as draft", detail: "Not ordered yet." },
      { label: "Save as ordered", detail: "Ordered but not arrived — stock doesn't change yet." },
      { label: "Save & receive all", detail: "Everything has arrived — adds it to stock straight away." },
    ],
    guideStep: "buy",
  },
  {
    pattern: "/purchases/[id]/edit",
    title: "Edit purchase",
    purpose: "Change an existing purchase.",
    actions: [{ label: "Update and save", detail: "If stock was already received, it is taken out, your changes saved, and received again." }],
    tips: ["A received purchase can't be changed if its stock has already been used or sold."],
    guideStep: "buy",
  },
  {
    pattern: "/purchases/[id]",
    title: "Purchase details",
    purpose: "One purchase: items, landed costs, what has arrived and what you've paid.",
    actions: [
      { label: "Mark ordered", detail: "Move a draft to ordered." },
      { label: "Receive stock", detail: "Record what arrived. Partial deliveries are fine — receive the rest later." },
      { label: "Record payment", detail: "Log money paid to the supplier." },
      { label: "Edit / Delete", detail: "Correct the purchase. Received stock is reversed first." },
    ],
    guideStep: "buy",
  },
  {
    pattern: "/purchases",
    title: "Purchases",
    purpose: "Everything you've bought from suppliers. Receiving a purchase is how bought materials and stock get into Inventory.",
    actions: [
      { label: "New purchase", detail: "Record a new purchase or order from a supplier." },
      { label: "Open a purchase", detail: "Receive stock, record a payment or edit it." },
      { label: "Search and filter", detail: "Find purchases by number, supplier, status or date." },
    ],
    tips: [
      "Purchases are not expenses. Their cost reaches profit when the goods are sold.",
      "Rent, ads, software and other running costs go under Expenses instead.",
    ],
    guideStep: "buy",
  },
  {
    pattern: "/suppliers/[id]",
    title: "Supplier details",
    purpose: "One supplier's details, the purchases you've made from them and what you still owe.",
    actions: [
      { label: "Edit details", detail: "Update their contact information." },
      { label: "See their purchases", detail: "Open a purchase to receive stock or record a payment." },
    ],
    guideStep: "suppliers",
  },
  {
    pattern: "/suppliers",
    title: "Suppliers",
    purpose: "The businesses and people you buy stock and materials from.",
    actions: [
      { label: "Add supplier", detail: "Save their details so you can pick them on purchases." },
      { label: "Open a supplier", detail: "See their purchases and what you owe them." },
    ],
    guideStep: "suppliers",
  },
  {
    pattern: "/expenses",
    title: "Expenses",
    purpose: "Running costs of the business that aren't stock: rent, ads, electricity, software, delivery fees and so on.",
    actions: [
      { label: "Record expense", detail: "Add the amount, date, category and an optional receipt." },
      { label: "Edit or delete", detail: "Fix an entry." },
      { label: "Filter", detail: "See expenses by category or date range." },
    ],
    tips: ["Expenses reduce net profit. Materials and stock you buy go under Purchases, not here."],
    guideStep: "expenses",
  },

  // ---- Insights ---------------------------------------------------------------
  {
    pattern: "/reports/[type]",
    title: "Report",
    purpose: "A detailed report built from your recorded transactions.",
    actions: [
      { label: "Filter", detail: "Choose the date range and any other filters this report offers." },
      { label: "Export", detail: "Download as CSV/Excel, or print to PDF." },
    ],
    guideStep: "reports",
  },
  {
    pattern: "/reports",
    title: "Reports",
    purpose: "Every report in one place: profit & loss, sales, orders, payments, expenses, product performance, stock value, purchases, production and wastage.",
    actions: [
      { label: "Open a report", detail: "Pick the one you need." },
      { label: "Export or print", detail: "Every report can be downloaded as CSV/Excel or printed to PDF." },
    ],
    guideStep: "reports",
  },
  {
    pattern: "/settings",
    title: "Settings",
    purpose: "Set up how Velqora works for your business.",
    actions: [
      { label: "Business details", detail: "Name, logo, location and currency." },
      { label: "Tax", detail: "Turn tax on or off, set its name, default rate and whether prices include it." },
      { label: "Features", detail: "Hide modules you don't use. Turning one off never deletes data." },
      { label: "Sales & inventory", detail: "Choose when an order counts as a sale, and whether stock may go negative." },
      { label: "Units, payment methods & numbering", detail: "Lists offered on forms, and prefixes like ORD-00012." },
      { label: "Demo data", detail: "Load sample data to explore, then delete it in one click." },
    ],
    guideStep: "setup",
  },
];

function toRegex(pattern: string) {
  const body = pattern
    .split("/")
    .map((seg) => (seg.startsWith("[") && seg.endsWith("]") ? "[^/]+" : seg.replace(/[.*+?^${}()|\\]/g, "\\$&")))
    .join("/");
  return new RegExp(`^${body}/?$`);
}

const COMPILED = SCREEN_HELP.map((h) => ({ help: h, re: toRegex(h.pattern) }));

/** Help for the screen at `pathname`, or `null` when there is none. */
export function helpForPath(pathname: string): ScreenHelp | null {
  return COMPILED.find((c) => c.re.test(pathname))?.help ?? null;
}

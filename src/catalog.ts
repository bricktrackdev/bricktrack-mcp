// Generated from the BrickTrack OpenAPI document. Do not edit by hand.

import type { EndpointEntry } from "./types.js";

export const MODE: "catalog" | "tools" = "tools";

export const CATALOG: readonly EndpointEntry[] = [
  {
    name: "check_product",
    title: "Check the price now",
    path: "/products/{product_id}/check",
    methods: ["POST"],
    description:
      "Check the price now. Asks for a check right away (1 credit), at most once per 5 minutes; earlier calls return the product unchanged. A paused product has to be resumed first. The check runs in the background; with wait=true the answer waits for it. Read last_e…",
    params: [
      {
        name: "product_id",
        type: "string",
        required: true,
        description: "product_id returned when the product was added",
      },
      {
        name: "wait",
        type: "boolean",
        required: false,
        description: "Answer once the check is done (up to 45 seconds)",
        default: true,
      },
    ],
    hints: {
      readOnlyHint: false,
      destructiveHint: false,
      openWorldHint: true,
    },
  },
  {
    name: "untrack_product",
    title: "Stop tracking a product",
    path: "/products/{product_id}",
    methods: ["DELETE"],
    description:
      "Stop tracking a product. Removes the product and its price history.",
    params: [
      {
        name: "product_id",
        type: "string",
        required: true,
        description: "product_id returned when the product was added",
      },
    ],
    hints: {
      readOnlyHint: false,
      destructiveHint: true,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: "get_account",
    title: "Plan and remaining credits",
    path: "/account",
    methods: ["GET"],
    description:
      "Plan and remaining credits. Your plan, the credits left (monthly allowance and packs), how many products you track and the credits they use per month, the credits each alert email costs, the days of history you can read and, on the free plan, the API and MCP requests…",
    params: [],
    hints: {
      readOnlyHint: true,
      destructiveHint: false,
      openWorldHint: false,
    },
  },
  {
    name: "get_price_history",
    title: "Get a product and its price history",
    path: "/products/{product_id}",
    methods: ["GET"],
    description:
      "Get a product and its price history. The product's latest state and every price read of the period, oldest first. The history covers every read of this set number on this marketplace, including those made before you added it, so a product added today can come with months of p…",
    params: [
      {
        name: "product_id",
        type: "string",
        required: true,
        description: "product_id returned when the product was added",
      },
      {
        name: "days",
        type: "integer",
        required: false,
        description:
          "History period in days. The free plan reads the last 30: history_days says which period was returned.",
        default: 90,
      },
    ],
    hints: {
      readOnlyHint: true,
      destructiveHint: false,
      openWorldHint: false,
    },
  },
  {
    name: "get_set_history",
    title: "Price history of any set number",
    path: "/history",
    methods: ["GET"],
    description:
      "Price history of any set number. Every price BrickTrack read for a set number on a marketplace over the period, whoever tracks it, oldest first, with the lowest, highest and average of those prices. A price the store gave in another currency than the marketplace's isn't p…",
    params: [
      {
        name: "set_number",
        type: "string",
        required: true,
        description: "LEGO set number (4 to 7 digits, like 75192)",
      },
      {
        name: "marketplace",
        type: "string",
        required: false,
        description: "LEGO store, e.g. com for lego.com/en-us",
        enum: ["com", "co.uk", "de", "fr"],
        default: "com",
      },
      {
        name: "days",
        type: "integer",
        required: false,
        description:
          "History period in days. The free plan reads the last 30: history_days says which period was returned.",
        default: 90,
      },
    ],
    hints: {
      readOnlyHint: true,
      destructiveHint: false,
      openWorldHint: false,
    },
  },
  {
    name: "list_products",
    title: "List tracked products",
    path: "/products",
    methods: ["GET"],
    description:
      "List tracked products. Your watchlist, newest first, with each product's latest state and its recent prices (trend). Filter with set_number (and marketplace) to know if a product is tracked, or with filter to get the same lists as the app's tabs.",
    params: [
      {
        name: "set_number",
        type: "string",
        required: false,
        description: "Only this set number",
      },
      {
        name: "marketplace",
        type: "string",
        required: false,
        description: "Only this LEGO store",
        enum: ["com", "co.uk", "de", "fr"],
      },
      {
        name: "filter",
        type: "string",
        required: false,
        description:
          "Only the products of one of the app's watchlist filters. all: Every tracked product (default). drops: Cheaper now than when the product was added. target: At or below its target price. out_of_stock: No offer at the last check. attention: The last check didn't go through (last_error is set): no cred…",
        enum: ["all", "drops", "target", "out_of_stock", "attention", "paused"],
        default: "all",
      },
      {
        name: "page",
        type: "integer",
        required: false,
        description: "Page number",
        default: 1,
      },
      {
        name: "limit",
        type: "integer",
        required: false,
        description: "Products per page",
        default: 20,
      },
    ],
    hints: {
      readOnlyHint: true,
      destructiveHint: false,
      openWorldHint: false,
    },
  },
  {
    name: "search_sets",
    title: "Search LEGO",
    path: "/search",
    methods: ["GET"],
    description:
      "Search LEGO. LEGO sets matching a name, a theme or the start of a set number (up to 20, the biggest first), from BrickTrack's catalog of official sets, to find the set number to track. price is null: a set's price is read once it's tracked. Free, limit…",
    params: [
      {
        name: "query",
        type: "string",
        required: true,
        description: "Keywords",
      },
      {
        name: "marketplace",
        type: "string",
        required: false,
        description: "LEGO store, e.g. com for lego.com/en-us",
        enum: ["com", "co.uk", "de", "fr"],
        default: "com",
      },
    ],
    hints: {
      readOnlyHint: true,
      destructiveHint: false,
      openWorldHint: true,
    },
  },
  {
    name: "track_product",
    title: "Track a product",
    path: "/products",
    methods: ["POST"],
    description:
      "Track a product. Adds a set number or a LEGO link to your watchlist. The first check runs in the background within seconds (checking is true until then): poll GET /products/{id}, or send wait: true to get the answer once it's done (up to 45 seconds). Each…",
    params: [
      {
        name: "product",
        type: "string",
        required: true,
        description: "set number (75192) or LEGO product link.",
      },
      {
        name: "marketplace",
        type: "string",
        required: false,
        description:
          "LEGO store, e.g. com for lego.com/en-us. A product link sets it on its own.",
        enum: ["com", "co.uk", "de", "fr"],
        default: "com",
      },
      {
        name: "target_price",
        type: "number",
        required: false,
        description:
          "Email the owner when the price goes at or below this amount (on the free plan, for the first 5 products with an alert). null removes it.",
        nullable: true,
      },
      {
        name: "interval_minutes",
        type: "integer",
        required: false,
        description:
          "Minutes between two checks (1440 = daily). Checks faster than daily need a plan or a credit pack: every 60 minutes with a pack or Starter, 30 with Pro, 5 with Business.",
        default: 1440,
      },
      {
        name: "wait",
        type: "boolean",
        required: false,
        description: "Answer once the first check is done (up to 45 seconds)",
        default: true,
      },
    ],
    hints: {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
  },
  {
    name: "update_product",
    title: "Change alerts and checks",
    path: "/products/{product_id}",
    methods: ["PATCH"],
    description:
      "Change alerts and checks. Target price, drop alerts, check interval, or pause. Send only what changes. On the free plan, alerts (price drop, back in stock, target price) email for the first 5 products added among the active ones with an alert set; the others stay t…",
    params: [
      {
        name: "product_id",
        type: "string",
        required: true,
        description: "product_id returned when the product was added",
      },
      {
        name: "target_price",
        type: "number",
        required: false,
        description:
          "Email the owner when the price goes at or below this amount (on the free plan, for the first 5 products with an alert). null removes it.",
        nullable: true,
      },
      {
        name: "interval_minutes",
        type: "integer",
        required: false,
        description:
          "Minutes between two checks (1440 = daily). Checks faster than daily need a plan or a credit pack: every 60 minutes with a pack or Starter, 30 with Pro, 5 with Business.",
      },
      {
        name: "alert_on_drop",
        type: "boolean",
        required: false,
        description:
          "Email when the price drops or the product is back in stock (on the free plan, for the first 5 products with an alert)",
      },
      {
        name: "paused",
        type: "boolean",
        required: false,
        description:
          "Stop checking (and charging) for now; false resumes, unless our team paused it (paused_by_team)",
      },
    ],
    hints: {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
];

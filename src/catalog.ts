// Generated from the ZalTrack OpenAPI document. Do not edit by hand.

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
    name: "get_article_history",
    title: "Price history of any article reference",
    path: "/history",
    methods: ["GET"],
    description:
      "Price history of any article reference. Every price ZalTrack read for an article reference on a marketplace over the period, whoever tracks it, oldest first, with the lowest, highest and average of those prices. A price the store gave in another currency than the marketplace's i…",
    params: [
      {
        name: "article_id",
        type: "string",
        required: true,
        description: "Zalando article reference (NI112N022-A11)",
      },
      {
        name: "marketplace",
        type: "string",
        required: false,
        description: "Zalando store, e.g. de for zalando.de",
        enum: ["de", "fr", "it", "es", "co.uk"],
        default: "de",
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
    name: "get_price_history",
    title: "Get a product and its price history",
    path: "/products/{product_id}",
    methods: ["GET"],
    description:
      "Get a product and its price history. The product's latest state and every price read of the period, oldest first. The history covers every read of this article reference on this marketplace, including those made before you added it, so a product added today can come with mont…",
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
    name: "list_products",
    title: "List tracked products",
    path: "/products",
    methods: ["GET"],
    description:
      "List tracked products. Your watchlist, newest first, with each product's latest state and its recent prices (trend). Filter with article_id (and marketplace) to know if a product is tracked, or with filter to get the same lists as the app's tabs.",
    params: [
      {
        name: "article_id",
        type: "string",
        required: false,
        description: "Only this article reference",
      },
      {
        name: "marketplace",
        type: "string",
        required: false,
        description: "Only this Zalando store",
        enum: ["de", "fr", "it", "es", "co.uk"],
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
    name: "search_zalando",
    title: "Search Zalando",
    path: "/search",
    methods: ["GET"],
    description:
      "Search Zalando. Zalando search results (sponsored included), to find the article reference of a product. Free, limited to 30 searches per hour.",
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
        description: "Zalando store, e.g. de for zalando.de",
        enum: ["de", "fr", "it", "es", "co.uk"],
        default: "de",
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
      "Track a product. Adds an article reference or a Zalando link to your watchlist. A reference alone works only for an article ZalTrack already knows (a search result, or one added by its link before): otherwise send its link. The first check runs in the back…",
    params: [
      {
        name: "product",
        type: "string",
        required: true,
        description:
          "article reference (NI112N022-A11) or Zalando product link. A reference alone works only for an article ZalTrack already knows (a search result, or one added by its link before): otherwise send its link.",
      },
      {
        name: "marketplace",
        type: "string",
        required: false,
        description:
          "Zalando store, e.g. de for zalando.de. A product link sets it on its own.",
        enum: ["de", "fr", "it", "es", "co.uk"],
        default: "de",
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

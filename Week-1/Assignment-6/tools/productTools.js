import { tool } from "langchain";
import { z } from "zod";

import {
    searchProduct,
    filterProducts,
    checkStock
} from "../services/productService.js";

export const searchProductTool = tool(
    async ({ productName }) => {
        console.log(
            `Tool executed: search_product | Product: ${productName}`
        );

        return JSON.stringify(
            searchProduct(productName)
        );
    },
    {
        name: "search_product",

        description: `
Retrieve a specific product from the internal store
catalogue using its product name.

Returns the fictional store price, specifications
and stock information.

Use this tool for questions about a specific store
product.
`,

        schema: z.object({
            productName: z.string()
                .trim()
                .min(1)
                .describe(
                    "The product name in the store catalogue"
                )
        })
    }
);

export const filterProductsTool = tool(
    async ({ category, maxPrice, minRamGB }) => {
        console.log(
            "Tool executed: filter_products",
            {
                category,
                maxPrice,
                minRamGB
            }
        );

        return JSON.stringify(
            filterProducts(
                category,
                maxPrice,
                minRamGB
            )
        );
    },
    {
        name: "filter_products",

        description: `
Find products in the internal store catalogue
matching a category, optional maximum price
and optional minimum RAM capacity.

Available categories are laptop and accessories.

The maximum price is inclusive.
Returns matching products including stock information,
even if a product is out of stock.
`,

        schema: z.object({
            category: z.string()
                .trim()
                .min(1)
                .describe(
                    "Product category: laptop or accessories"
                ),

            maxPrice: z.number()
                .finite()
                .nonnegative()
                .optional()
                .describe(
                    "Maximum product price in INR, inclusive"
                ),

            minRamGB: z.number()
                .finite()
                .int()
                .positive()
                .optional()
                .describe(
                    "Minimum required RAM capacity in GB"
                )
        })
    }
);

export const checkStockTool = tool(
    async ({ productName }) => {
        console.log(
            `Tool executed: check_stock | Product: ${productName}`
        );

        return JSON.stringify(
            checkStock(productName)
        );
    },
    {
        name: "check_stock",

        description: `
Check whether a specific product is available
in the internal store.

Returns the actual stock quantity and availability
from the fictional store catalogue.
`,

        schema: z.object({
            productName: z.string()
                .trim()
                .min(1)
                .describe(
                    "The product name to check for availability"
                )
        })
    }
);
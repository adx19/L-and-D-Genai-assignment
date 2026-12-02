import { tool } from "langchain";
import { z } from "zod";

import {
    getTotalExpenses,
    getCategoryExpenses,
    getExpenseBreakdown,
    getBudgetStatus
} from "../services/expenseService.js";

export const totalExpensesTool = tool(
    async () => {
        console.log("Tool executed: get_total_expenses");

        return JSON.stringify({
            total: getTotalExpenses(),
            currency: "INR"
        });
    },
    {
        name: "get_total_expenses",

        description: `
Retrieve the total expenditure for the current
simulated month in INR.
`,

        schema: z.object({})
    }
);

export const categoryExpensesTool = tool(
    async ({ category }) => {
        console.log(
            `Tool executed: get_category_expenses | Category: ${category}`
        );

        return JSON.stringify(
            getCategoryExpenses(category)
        );
    },
    {
        name: "get_category_expenses",

        description: `
Retrieve the total expenditure for a specific
expense category. Returns a not-found result
if the category has no recorded expenses.
`,

        schema: z.object({
            category: z.string().describe(
                "The expense category to retrieve"
            )
        })
    }
);

export const expenseBreakdownTool = tool(
    async () => {
        console.log("Tool executed: get_expense_breakdown");

        const breakdown = getExpenseBreakdown();

        const highestCategory = Object.entries(breakdown)
            .reduce((highest, current) => {
                if (!highest || current[1] > highest[1]) {
                    return current;
                }

                return highest;
            }, null);

        return JSON.stringify({
            breakdown,
            highestCategory: highestCategory
                ? {
                    category: highestCategory[0],
                    amount: highestCategory[1]
                }
                : null,
            currency: "INR"
        });
    },
    {
        name: "get_expense_breakdown",

        description: `
Retrieve spending grouped by category and identify
the highest spending category. Use this tool for
spending comparisons and budgeting suggestions.
`,

        schema: z.object({})
    }
);

export const budgetStatusTool = tool(
    async ({ proposedAmount }) => {
        console.log(
            "Tool executed: get_budget_status",
            { proposedAmount }
        );

        return JSON.stringify(
            getBudgetStatus(proposedAmount)
        );
    },
    {
        name: "get_budget_status",

        description: `
Retrieve the monthly budget, total expenditure
and remaining balance.

If the user asks about an additional purchase,
provide the proposed amount to calculate whether
the purchase fits within the remaining budget.
`,

        schema: z.object({
            proposedAmount: z.number()
                .finite()
                .positive()
                .optional()
                .describe(
                    "Optional proposed additional spending in INR"
                )
        })
    }
);
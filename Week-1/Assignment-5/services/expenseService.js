import {
    expenses,
    monthlyBudget
} from "../data/expenses.js";

export function getTotalExpenses(records = expenses) {
    return records.reduce(
        (total, expense) => total + expense.amount,
        0
    );
}

export function getCategoryExpenses(
    category,
    records = expenses
) {
    const normalizedCategory = category.trim().toLowerCase();

    const matchingExpenses = records.filter(
        expense =>
            expense.category.toLowerCase() === normalizedCategory
    );

    if (matchingExpenses.length === 0) {
        return {
            category: normalizedCategory,
            found: false,
            message: "No expenses recorded for this category"
        };
    }

    const total = getTotalExpenses(matchingExpenses);

    return {
        category: normalizedCategory,
        found: true,
        total,
        currency: "INR"
    };
}

export function getExpenseBreakdown(records = expenses) {
    return records.reduce((breakdown, expense) => {
        const category = expense.category.toLowerCase();

        breakdown[category] =
            (breakdown[category] || 0) + expense.amount;

        return breakdown;
    }, Object.create(null));
}

export function getBudgetStatus(
    proposedAmount,
    records = expenses,
    budget = monthlyBudget
) {
    const total = getTotalExpenses(records);
    const remaining = budget - total;

    const result = {
        budget,
        total,
        remaining,
        currency: "INR"
    };

    if (proposedAmount !== undefined) {
        const projectedTotal = total + proposedAmount;
        const projectedRemaining = budget - projectedTotal;

        result.proposedAmount = proposedAmount;
        result.projectedTotal = projectedTotal;
        result.projectedRemaining = projectedRemaining;
        result.withinBudget = projectedRemaining >= 0;
        result.exceedsBy = Math.max(0, -projectedRemaining);
    }

    return result;
}
import { isIdeasEnabled } from "./ideas";
import { Types } from "mongoose";
import { BudgetModel } from "../Collections/Budget";
import { SavingsModel } from "../Collections/Savings";
import { TransactionModel } from "../Collections/Transactions";
import { UserModel } from "../Collections/User";

export const supportedPeriods = [30, 90] as const;
export type Period = typeof supportedPeriods[number];

type SpendingDay = {
    date: string;
    spent: number;
    saved: number;
};

export async function getOverview(userId: string, days: Period, now = new Date()) {
    const end = new Date(now);
    end.setUTCHours(0, 0, 0, 0);
    end.setUTCDate(end.getUTCDate() + 1);
    const start = new Date(end);
    start.setUTCDate(start.getUTCDate() - days);

    const match = { userId: new Types.ObjectId(userId), date: { $gte: start, $lt: end } };
    const [user, budget, savings, recent, totals, categories, activity] = await Promise.all([
        UserModel.findById(userId).select("balance incomeEntries").lean(),
        BudgetModel.findOne({ userId }).lean(),
        SavingsModel.findOne({ userId }).lean(),
        TransactionModel.find(match)
            .select("transactionName title amount type on date").sort({ date: -1, _id: -1 }).limit(30).lean(),
        TransactionModel.aggregate<{ _id: string; amount: number }>([
            { $match: match },
            { $group: { _id: "$on", amount: { $sum: "$amount" } } },
        ]),
        TransactionModel.aggregate<{ _id: string; amount: number }>([
            { $match: { ...match, on: "budget" } },
            { $group: { _id: "$title", amount: { $sum: "$amount" } } },
            { $sort: { amount: -1, _id: 1 } },
            { $limit: 5 },
        ]),
        TransactionModel.aggregate<SpendingDay>([
            { $match: match },
            { $group: {
                _id: { $dateToString: { format: "%Y-%m-%d", date: "$date" } },
                spent: { $sum: { $cond: [{ $eq: ["$on", "budget"] }, "$amount", 0] } },
                saved: { $sum: { $cond: [{ $eq: ["$on", "saving"] }, "$amount", 0] } },
            } },
            { $project: { _id: 0, date: "$_id", spent: 1, saved: 1 } },
        ]),
    ]);
    if (!user) return;

    const daily = new Map(activity.map(day => [day.date, day]));
    const trend = Array.from({ length: days / 5 }, (_, index) => {
        const firstDay = new Date(start);
        firstDay.setUTCDate(start.getUTCDate() + index * 5);
        const period = { date: firstDay.toISOString().slice(0, 10), spent: 0, saved: 0 };
        for (let offset = 0; offset < 5; offset++) {
            const day = new Date(firstDay);
            day.setUTCDate(firstDay.getUTCDate() + offset);
            const entry = daily.get(day.toISOString().slice(0, 10));
            period.spent += entry?.spent ?? 0;
            period.saved += entry?.saved ?? 0;
        }
        return period;
    });
    const spent = totals.find(total => total._id === "budget")?.amount ?? 0;
    const saved = totals.find(total => total._id === "saving")?.amount ?? 0;
    const budgets = (budget?.categories ?? []).map(({ title, target, spent }) => ({ title, target, spent }));
    const goals = (savings?.savings ?? []).map(({ title, target, current }) => ({ title, target, current }));
    const topCategories = categories.map(({ _id, amount }) => ({ title: _id, amount }));
    const nearLimit = budgets.filter(item => item.target > 0 && item.spent / item.target >= 0.9).length;
    const findings: string[] = [];
    if (spent > 0 && topCategories.length) {
        const top = topCategories[0];
        findings.push(`${top.title} accounts for ${Math.round(top.amount / spent * 100)}% of spending in this period.`);
    }
    if (nearLimit) findings.push(`${nearLimit} of ${budgets.length} budgets have used at least 90% of their limit.`);
    if (spent === 0 && saved === 0) findings.push("Record a transaction to see your spending and saving patterns.");
    else if (saved === 0) findings.push("There were no savings contributions in this period.");

    return {
        incomeEntries: (user.incomeEntries ?? []).sort((a, b) => b.date.getTime() - a.date.getTime()),
        balance: user.balance, spent, saved, budgets, goals, topCategories, trend, recent, findings,
        aiEnabled: isIdeasEnabled(),
    };
}

export type Overview = NonNullable<Awaited<ReturnType<typeof getOverview>>>;

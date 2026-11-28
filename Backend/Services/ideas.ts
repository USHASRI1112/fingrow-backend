import type { Overview, Period } from "./overview";

function groqKey() {
    return process.env.GROQ_API_KEY?.trim();
}

export function isIdeasEnabled(): boolean {
    return Boolean(groqKey());
}

export async function generateIdeas(overview: Overview, days: Period): Promise<string[]> {
    const apiKey = groqKey();
    if (!apiKey) throw new Error("Groq API key is missing");
    const summary = {
        currency: "INR",
        days,
        spent: overview.spent,
        contributedToSavings: overview.saved,
        spendingByFiveDayPeriod: overview.trend.map(period => period.spent),
        budgetUtilization: overview.budgets.slice(0, 20).map(({ spent, target }) => target > 0 ? Math.round(100 * spent / target) : 0),
        savingsGoalProgress: overview.goals.slice(0, 20).map(({ current, target }) => target > 0 ? Math.round(100 * current / target) : 0),
    };
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
        signal: AbortSignal.timeout(45_000),
        body: JSON.stringify({
            model: "openai/gpt-oss-20b",
            max_completion_tokens: 1024,
            reasoning_effort: "low",
            messages: [
                {
                    role: "system",
                    content: "Give up to three practical budgeting or savings ideas based on the aggregate summary. Each idea should be one short sentence. Do not invent income, expenses, or obligations. Avoid investment, tax, or debt product advice.",
                },
                { role: "user", content: JSON.stringify(summary) },
            ],
            response_format: {
                type: "json_schema",
                json_schema: {
                    name: "budgeting_ideas",
                    strict: true,
                    schema: {
                        type: "object",
                        properties: { ideas: { type: "array", items: { type: "string" } } },
                        required: ["ideas"],
                        additionalProperties: false,
                    },
                },
            },
        }),
    });
    if (!response.ok) throw new Error(`Groq returned HTTP ${response.status}`);
    const result = await response.json() as { choices?: { message?: { content?: string } }[] };
    const payload: unknown = JSON.parse(result.choices?.[0]?.message?.content ?? "null");
    if (typeof payload !== "object" || payload === null || !("ideas" in payload) || !Array.isArray(payload.ideas)) {
        throw new Error("Groq returned an invalid response");
    }
    const ideas = payload.ideas
        .filter((idea): idea is string => typeof idea === "string" && idea.trim().length > 0)
        .slice(0, 3)
        .map(idea => idea.trim().slice(0, 350));
    if (!ideas.length) throw new Error("Groq returned no ideas");
    return ideas;
}

import { generateIdeas } from "../Services/ideas";
import { Overview } from "../Services/overview";

describe("AI budgeting ideas", () => {
    it("shares aggregate totals and validates the suggestions", async () => {
        const previous = process.env.GROQ_API_KEY;
        process.env.GROQ_API_KEY = "test-key";
        const fetch = jest.spyOn(globalThis, "fetch").mockResolvedValue({
            ok: true,
            json: async () => ({ choices: [{ message: { content: JSON.stringify({ ideas: ["Review recurring expenses.", false, ""] }) } }] }),
        } as Response);
        const overview: Overview = {
            incomeEntries: [], balance: 7123, spent: 100, saved: 25, recent: [], findings: [], topCategories: [],
            trend: [{ date: "2026-11-10", spent: 100, saved: 25 }],
            budgets: [{ title: "Private category", spent: 100, target: 200 }],
            goals: [{ title: "Private goal", current: 25, target: 100 }],
            aiEnabled: true,
        };
        try {
            await expect(generateIdeas(overview, 30)).resolves.toEqual(["Review recurring expenses."]);
            const requestBody = JSON.parse(String(fetch.mock.calls[0][1]?.body));
            expect(fetch.mock.calls[0][0]).toBe("https://api.groq.com/openai/v1/chat/completions");
            expect(fetch.mock.calls[0][1]?.headers).toMatchObject({ Authorization: "Bearer test-key" });
            expect(requestBody.model).toBe("openai/gpt-oss-20b");
            expect(requestBody.response_format.json_schema.strict).toBe(true);
            expect(JSON.parse(requestBody.messages[1].content)).toEqual({
                currency: "INR", days: 30, spent: 100, contributedToSavings: 25,
                spendingByFiveDayPeriod: [100], budgetUtilization: [50], savingsGoalProgress: [25],
            });
        } finally {
            fetch.mockRestore();
            if (previous === undefined) delete process.env.GROQ_API_KEY;
            else process.env.GROQ_API_KEY = previous;
        }
    });
});

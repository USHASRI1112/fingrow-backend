import axios from "axios";
const API_URL = `http://localhost:5050/api`;
jest.mock("axios");

describe("Checking reports", () => {
    it("Should check total income and excepses", async () => {
        const res = {
            status: 200,
            data: {
                totalIncome: 2000,
                totalExpenses: 3000,
            },
        };
        (axios.post as jest.Mock).mockResolvedValue(res);

        const response = await axios.post(`${API_URL}/income-expenses/usha`);
        expect(response.status).toBe(200);
        expect(response.data).toEqual({
            totalIncome: 2000,
            totalExpenses: 3000,
        });
    });
    it("Should check total budget summary", async () => {
        const res = {
            status: 200,
            data: [
                {
                    title: "Food",
                    target: 8000,
                    spent: 8000,
                },
            ],
        };
        (axios.post as jest.Mock).mockResolvedValue(res);

        const response = await axios.post(`${API_URL}/budget-summary/usha`);
        expect(response.status).toBe(200);
        expect(response.data).toEqual([
            {
                title: "Food",
                target: 8000,
                spent: 8000,
            },
        ]);
    });

    it("Should handle error for total income and expenses", async () => {
        const errorMessage = "Error fetching income and expenses";
        (axios.post as jest.Mock).mockRejectedValue(new Error(errorMessage));

        try {
            await axios.post(`${API_URL}/income-expenses/usha`);
        } catch (error: any) {
            expect(error.message).toBe(errorMessage);
        }
    });

    it("Should handle error for budget summary", async () => {
        const errorMessage = "Error fetching budget summary";
        (axios.post as jest.Mock).mockRejectedValue(new Error(errorMessage));

        try {
            await axios.post(`${API_URL}/budget-summary/usha`);
        } catch (error: any) {
            expect(error.message).toBe(errorMessage);
        }
    });

    it("Should handle error for report generation", async () => {
        const errorMessage = "Error fetching report";
        (axios.get as jest.Mock).mockRejectedValue(new Error(errorMessage));

        try {
            await axios.get(`${API_URL}/report/usha`);
        } catch (error: any) {
            expect(error.message).toBe(errorMessage);
        }
    });

    it("Should handle error for savings progress", async () => {
        const errorMessage = "Error fetching savings progress";
        (axios.get as jest.Mock).mockRejectedValue(new Error(errorMessage));

        try {
            await axios.get(`${API_URL}/savings-progress/usha`);
        } catch (error: any) {
            expect(error.message).toBe(errorMessage);
        }
    });


    it("Should check report generation", async () => {
        const res = {
            status: 200,
            data: {
                totalIncomeAndExpenses: {
                    totalIncome: 5000,
                    totalExpenses: 2000,
                },
                budgetUsageSummary: [
                    {
                        title: "Travel",
                        target: 3000,
                        spent: 2500,
                    },
                ],
                progressPercentage: 75,
            },
        };
        (axios.get as jest.Mock).mockResolvedValue(res);

        const response = await axios.get(`${API_URL}/report/usha`);
        expect(response.status).toBe(200);
        expect(response.data).toEqual({
            totalIncomeAndExpenses: {
                totalIncome: 5000,
                totalExpenses: 2000,
            },
            budgetUsageSummary: [
                {
                    title: "Travel",
                    target: 3000,
                    spent: 2500,
                },
            ],
            progressPercentage: 75,
        });
    });

    it("Should check savings progress", async () => {
        const res = {
            status: 200,
            data: {
                goal: 10000,
                currentSavings: 7500,
                progressPercentage: 75,
            },
        };
        (axios.get as jest.Mock).mockResolvedValue(res);

        const response = await axios.get(`${API_URL}/savings-progress/usha`);
        expect(response.status).toBe(200);
        expect(response.data).toEqual({
            goal: 10000,
            currentSavings: 7500,
            progressPercentage: 75,
        });
    });
});

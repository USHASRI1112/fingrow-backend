import express from "express";
import { BudgetModel } from "../Collections/Budget";
import { addBudget, updateBudgetDetails } from "../Updation/budget";
import { UserModel } from "../Collections/User";

export const budgetRouter = express.Router();

budgetRouter.get("/budget", async (req, res) => {
    try {
        const budgets = await BudgetModel.find();
        res.send(budgets);
    } catch (e) {
        res.send("Error returning users");
    }
});

budgetRouter.post("/budget/:username", async (req, res) => {
    try {
        // req.body.categories.map(async (budget: any) => {
            const result = await addBudget(req.params.username, req.body.categories);
            console.log("Added",result);
        // });
        res.send("Inserted budget succesfully");
    } catch (e) {
        res.send(e);
    }
});

budgetRouter.put("/budget/:username", async (req, res) => {
    try {
        await updateBudgetDetails(req.params.username, req.body);
        res.send("Updates budget successfully");
    } catch (e) {
        res.send(e);
    }
});

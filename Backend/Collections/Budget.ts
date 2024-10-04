import { Schema } from "mongoose";
import { config } from "../Config/Config";

const budgetSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "users",
        required: true,
    },
    categories: [
        {
            title: {
                type: String,
                required: true,
            },
            target: {
                type: Number,
                required: true,
            },
            spent: {
                type: Number,
                required: true,
            },
            transactions: [{ type: Schema.Types.ObjectId, ref: "Transaction" }],
        },
    ],
});

export const BudgetModel = config.model("budget", budgetSchema);
console.log("Budget Model created");

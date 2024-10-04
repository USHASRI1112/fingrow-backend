import { Schema } from "mongoose";
import { config } from "../Config/Config";
import { transaction } from "../Types/transaction";

const transactionSchema = new Schema<transaction>({
    amount:{
        type:Number,
        required:true
    },
    date:{
        type:Date,
        required:true
    },
    type:{
        type:String,
        required:true
    },
    category:{
        type:String,
        required:true
    }
})

export const TransactionModel = config.model<transaction>('transactions',transactionSchema);
console.log("Transaction Model created");

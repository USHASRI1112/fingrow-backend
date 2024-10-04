import { Schema } from "mongoose";
import { config } from "../Config/Config";

const savingsSchema = new Schema({
    userId:{
        type:Schema.Types.ObjectId,
        ref:'users',
        required:true,
        
    },
    savings:[{
        title:{
            type:String,
            required:true,
        },
        target:{
            type:Number,
            required:true,
        },
        current:{
            type:Number,
            required:true,
        }
    }],
})

export const SavingsModel = config.model("savings",savingsSchema);
console.log("Savings Model created");
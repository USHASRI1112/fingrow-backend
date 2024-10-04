import { Schema } from "mongoose";
import { config } from "../Config/Config";
import { user } from "../Types/User";

const userSchema = new Schema<user>({
    name:{
        type:String,
        required:true,
    },
    password:{
        type:String,
        required:true
    },
    totalIncome:{
        type:Number,
        required:true,
    },
    otherIncome:{
        type:Number,
        required:true,
    },
    otherSavings:{
        type:Number,
        required:true,
    },
    salary:{
        type:Number,
        required:true,
    },
    balance:{
        type:Number,
        required:true,
        default:function(){return this.totalIncome}
    }
})

export const UserModel = config.model<user>("users",userSchema);
console.log("User Model Created");


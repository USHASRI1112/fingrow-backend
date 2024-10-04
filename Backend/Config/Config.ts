import mongoose, {Connection} from "mongoose";
export const config : Connection = mongoose.createConnection('mongodb://localhost/fingrowDB')
console.log("Connected")

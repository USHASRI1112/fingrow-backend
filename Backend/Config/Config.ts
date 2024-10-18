import mongoose, {Connection} from "mongoose";
let config:Connection;
try{
    config=mongoose.createConnection('mongodb://localhost/fingrowDB')
    console.log("Connected")
}
catch(error:any){
    throw new Error("Database connection failed: " + error.message);
}
export {config};

import express from 'express'
import { SavingsModel } from '../Collections/Savings';
import { addSavings, updateSavings } from '../Updation/savings';

export const savingsRouter = express.Router();

savingsRouter.get('/savings',async(req,res)=>{
    try{
        const savings = await SavingsModel.find();
        res.send(savings)
    }
    catch(e){
        res.send("Error returning users")
    }
})


savingsRouter.post('/savings/:username',async(req,res)=>{
    try{
        console.log(req.body)
        const result = await addSavings(req.params.username,req.body);
        res.send(result)
    }
    catch(e){
        res.send(e);
    }
})


savingsRouter.put('/savings/:username',async(req,res)=>{
    try{
        await updateSavings(req.params.username,req.body);
        res.send("Updates savings successfully")
    }
    catch(e){
        res.send(e)
    }
})


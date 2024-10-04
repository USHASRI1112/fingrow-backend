import express from 'express'
import { UserModel } from '../Collections/User';
import { insertUser } from '../Insertion/Insertion';

export const userRouter = express.Router();

userRouter.get('/users',async(req,res)=>{
    try{
        const users = await UserModel.find();
        return users;
    }
    catch(e){
        res.send("Error returning users")
    }
})


userRouter.post('/users',async(req,res)=>{
    try{
        await insertUser(req.body);
        res.send("User inserted succesfully")
    }
    catch(e){
        res.send(e);
    }
})


import express from 'express'
import { User } from '../Classes/User';
import { UserModel } from '../Collections/User';
export const userRouter = express.Router();

userRouter.post('/users',async(req,res)=>{
    try{
        const { name, password, totalIncome, balance } = req.body;
        const user = new User(name, password, totalIncome, balance);
        const result = await user.create();
        res.send(result)
    }
    catch(error:any){   
        res.status(500).json({ message: 'Error creating user: ' + error.message });
    }   
})


userRouter.post('/users/:username',async(req,res)=>{
    try{
        const username = req.params.username;
        const password = req.body.password;
        const user= await UserModel.findOne({name:username});
        if(!user){
            res.send("User not found");
        }
        if(user&& user.password===password){
            res.send(user);
        }
        else{
            res.status(500).send("Invalid Credentials")
        }
    }
    catch(e){
        res.status(500).send("Something went wrong")
    }
})
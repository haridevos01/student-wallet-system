import express from "express";
import Student from "../models/Student.js";
import Transaction from "../models/Transaction.js";
import mongoose from "mongoose";

const router = express.Router();

//create 

router.post("/create",async(req,res)=>{
    try{
        const { name,email}=req.body;

        //validation
        if(!name  || !email) {
            return res.status(400).json({error: "Name and email required"});
        }


        //check existing student
        const existing =await Student.findOne({email});
        if(existing){
            return res.status(400).json({error:"student already exists"});
        }

        //create student
        const student = await Student.create({
            name,email
        });
        res.status(201).json({
            message:"student created successfully",
            student
        });
    }catch (err){
        res.status(500).json({error:err.message});
    }
});
//transfer money

router.post("/transfer",async(req,res)=>{
    const {fromEmail,toEmail,amount}=req.body;
    const session= await mongoose.startSession();
    session.startTransaction();
    try{

        const amountNumber = Number(amount);
        if(amountNumber <= 0){
            throw new Error("Amount must be greater than 0");
        }
        const fromStudent = await Student.findOne({email:fromEmail}).session(session);
        const toStudent = await Student.findOne({email:toEmail}).session(session);

        if(!fromStudent || !toStudent){
            throw new Error("student  not found");
        }

        if(fromStudent.walletBalance < amount){
            throw new Error("Insufficient balance");

        }

        //deduction and add

        fromStudent.walletBalance -= amount;
        toStudent.walletBalance += amount;

        await fromStudent.save({session});
        await toStudent.save({session});

        await Transaction.create([{
            from:fromEmail,
            to:toEmail,
            amount
        }],{session})

        await session.commitTransaction();
        session.endSession();

        res.json({message:"Transfer successful"})
    } catch(error){
        await session.abortTransaction();
        session.endSession();
        res.status(400).json({error:error.message});

    }
})

//search student
router.get("/",async(req,res)=>{
    const {name}=req.query;
    const result = await Student.find({
        name:new RegExp(name,"i")
    });
    res.json(result);
});

export default  router;
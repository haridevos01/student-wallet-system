import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema({
    from:String,
    to:String,
    amount:Number,
    createdAt:{
        type:Date,
        default:Date,
        default:Date.now,
        index:true,
    }
})
export default mongoose.model("Transaction",transactionSchema);
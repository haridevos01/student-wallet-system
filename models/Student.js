import mongoose  from "mongoose";

const studentSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        index:true,
    },

    email:{
        type:String,
        required:true,
        unique:true,
    },
    walletBalance:{
        type:Number,
        default:0,
    }
})

studentSchema.index({name:1,email:1})

export default mongoose.model("Student",studentSchema);
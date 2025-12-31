import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import WalletRoutes from "./routes/WalletRoutes.js";

dotenv.config();

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log("Connected to atlas DB"))
.catch(err => console.log(err));

app.use("/wallet",WalletRoutes);


app.listen(5000,()=>console.log("Server running on port 5000"))

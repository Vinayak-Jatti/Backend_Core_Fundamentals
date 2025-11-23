import express from "express";
const app = express();
import dotenv from "dotenv";
dotenv.config;
import mongoose from "mongoose";
import cors from "cors";
import connectDB from "./config/db.js";

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Wellcome to root page!!");
});

connectDB();

app.listen(3000, () => {
  console.log("sever id runnning on port : 3000");
});

import express from "express";
import todoRoute from "./src/route/todoRoute.js";
import { dbConnect } from "./src/config/dbConnect.js";
import cors from "cors"
import dotenv from "dotenv/config"

const app = express();
const port = process.env.PORT

dbConnect()
app.use(cors())
app.use(express.json())
app.use('/', todoRoute);


app.listen(port, () => {
    console.log(`Server is running ${port}`);
});
import express from "express"
import "dotenv/config"
import { ENV } from "./config/env.js";
import {connectDB} from "./config/db.js";
import {clerkMiddleware} from "@clerk/express";
import {functions, inngest} from "./config/inngest.js";
import { serve } from "inngest/express";

const app = express()

app.use(express.json())
app.use(clerkMiddleware())

app.use("/api/inngest", serve({ client: inngest, functions }));
app.get("/", (req, res) => {
    res.send("Hello World!")
})

const startServer = async () => {
    try{
        await connectDB();
        if (ENV.NODE_ENV !== "production") {
            console.log("db connected & env.js completed");
        }
    }
    catch(error){
        console.error("Error connecting to db server", error);
        process.exit(1);
    }
}

startServer();

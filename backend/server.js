import express from 'express'
import dotenv from "dotenv"
import ratelimiter from "./middleware/rateLimiter.js";
import routerTrans from './routes/transaction.Route.js';
import routerFolder from './routes/folder.Route.js';
import { sql } from "./config/db.config.js";
import job from "./config/cron.js";


dotenv.config();
const app = express();
const PORT = process.env.PORT || 5001;
app.use(ratelimiter)
app.use(express.json());
app.use(routerTrans);
app.use(routerFolder);

if(process.env.NODE_ENV !== "development") job.start();

// DB Table making
async function initDB() {
    try {
        await sql`CREATE TABLE IF NOT EXISTS transactions (
            id SERIAL PRIMARY KEY,
            user_id  VARCHAR(255) NOT NULL,
            title VARCHAR(255) NOT NULL,
            folder VARCHAR(255) NOT NULL,
            amount NUMERIC(10,2) NOT NULL,
            category VARCHAR(255) NOT NULL,
            created_at DATE NOT NULL DEFAULT CURRENT_DATE
        );`;

        await sql`CREATE TABLE IF NOT EXISTS folderSubfolder (
            id SERIAL PRIMARY KEY,
            user_id  VARCHAR(255) NOT NULL,
            folder VARCHAR(255) NOT NULL,
            percentage NUMERIC(10,2) NOT NULL,
            subfolder VARCHAR(255) NOT NULL
        );`;

        await sql`CREATE TABLE IF NOT EXISTS folderDreams (
            id SERIAL PRIMARY KEY,
            user_id VARCHAR(255) NOT NULL,
            folder VARCHAR(255) NOT NULL,
            dream VARCHAR(255) NOT NULL,
            amount NUMERIC(10,2) NOT NULL
        );`;

        console.log("DB connection successfully. ✅")
    } catch (error) {
        console.log("DB connection failed. ❌");
        console.log(error);
        process.exit(1);
    }
}

app.listen(PORT, () => {
    console.log("Server start.", PORT);
    initDB();
});

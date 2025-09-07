import express from 'express'
import cors from 'cors'
import dotenv from "dotenv"
import ratelimiter from "./middleware/rateLimiter.js";
import router from './routes/transaction.Route.js';
import { sql } from "./config/db.config.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5001;
app.use(ratelimiter)
app.use(express.json());
app.use(router);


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
            uploaded BOOL DEFAULT TRUE,
            created_at DATE NOT NULL DEFAULT CURRENT_DATE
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

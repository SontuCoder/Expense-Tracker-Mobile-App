import expres from "express";
import { sql } from "../config/db.config.js";
const router = expres.Router();

router.get("/api/folder/folderDetails/:user_id", async (req, res) => {
    try {
        const { user_id } = req.params;
        if (!user_id)
            return res.status(400).json({ message: "User ID is requied." });

        const folderSubfolder =
            await sql`SELECT  folder, percentage, subfolder FROM folderSubfolder WHERE user_id = ${user_id};`;
        const response = folderSubfolder.reduce((acc, row) => {
            if (!acc[row.folder]) {
                acc[row.folder] = [];
            }
            acc[row.folder].push({
                subfol: row.subfolder,
                per: row.percentage,
            });
            return acc;
        }, {});
        console.log(response);
        res.status(200).json(response);
    } catch (error) {
        console.log("Error fetcheing in folder details.");
        console.log(error);
        res.status(500).json({ message: "Internal server error." });
    }
});

router.get("/api/folder/dreams/:user_id", async (req, res) => {
    try {
        const { user_id } = req.params;
        if (!user_id)
            return res.status(400).json({ message: "User ID is requied." });

        const folderDreams =
            await sql`SELECT  folder, dream, amount FROM folderDreams WHERE user_id = ${user_id};`;
        const response = folderDreams.reduce((acc, row) => {
            if (!acc[row.folder]) {
                acc[row.folder] = [];
            }
            acc[row.folder].push({
                dream: row.dream,
                amount: row.amount,
            });
            return acc;
        }, {});
        console.log(response);
        res.status(200).json(response);
    } catch (error) {
        console.log("Error fetcheing in dream details.");
        console.log(error);
        res.status(500).json({ message: "Internal server error." });
    }
})

router.post("/api/folder/adddream", async (req, res) => {
    try {
        const { user_id, folder, amount, dream } = req.body;
        if (!user_id || !folder || !dream || amount === undefined ) return res.status(400).json({ message: "All fields are requied." });

        const folderDream = await sql`
            INSERT INTO folderDreams (user_id, folder, dream,  amount)
            VALUES (${user_id}, ${folder}, ${dream}, ${amount})
            RETURNING *`
        res.status(201).json({ message: "Dream added successfully.", folderDream })

    } catch (error) {
        console.log("Error creating in this dream.");
        console.log(error);
        res.status(500).json({ message: "Internal server error." })
    }
});

router.delete("/api/folder/deletedream/:dream_id", async (req, res) => {
    try {
        const { dream_id } = req.params;

        if (isNaN(parseInt(dream_id))) return res.status(400).json({ message: "Please enter a valied dream." })

        const Dreams = await sql`
        DELETE FROM folderDreams WHERE id = ${dream_id} RETURNING *;`

        if (Dreams.length === 0) return res.status(404).json({ message: "Dream not found." })

        res.status(201).json({ message: "Dream deleted successfully." })
    } catch (error) {
        console.log("Error deleting in this dream.");
        console.log(error);
        res.status(500).json({ message: "Internal server error." })
    }
})
export default router;

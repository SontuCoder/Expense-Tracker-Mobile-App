import expres from "express"
import { sql } from "../config/db.config.js";
const router = expres.Router();

router.get("/", (req, res) => res.send("My App"))

router.post("/api/transactions/add", async (req, res) => {
    try {
        const { user_id, folder, amount, title, category } = req.body;
        if (!user_id || !folder || !title || amount === undefined || !category ) return res.status(400).json({ message: "All fields are requied." });

        const transaction = await sql`
            INSERT INTO transactions (user_id, folder, title, amount, category)
            VALUES (${user_id}, ${folder}, ${title}, ${amount}, ${category})
            RETURNING *`
        res.status(201).json({ message: "Transaction added successfully.", transaction })

    } catch (error) {
        console.log("Error creating in this transactions.");
        res.status(500).json({ message: "Internal server error." })
    }
})

// router.get("/api/transactions/get/:user_id", async (req, res) => {
//     try {
//         const { user_id } = req.params;
//         if (!user_id) return res.status(400).json({ message: "User ID is requied." });

//         const transactions = await sql`
//         SELECT * FROM transactions WHERE user_id = ${user_id} ORDER BY created_at DESC`;

//         res.status(201).json({ message: "Transactions fetched successfully.", transactions.slice() })
//     } catch (error) {
//         console.log("Error getting in this transactions.");
//         console.log(error);
//         res.status(500).json({ message: "Internal server error." })
//     }
// })

router.delete("/api/transactions/delete/:trans_id", async (req, res) => {
    try {
        const { trans_id } = req.params;

        if (isNaN(parseInt(trans_id))) return res.status(400).json({ message: "Please enter a valied transaction." })

        const transactions = await sql`
        DELETE FROM transactions WHERE id = ${trans_id} RETURNING *;`

        if (transactions.length === 0) return res.status(404).json({ message: "Transaction not found." })

        res.status(201).json({ message: "Transactions deleted successfully." })
    } catch (error) {
        console.log("Error deleting in this transactions.");
        console.log(error);
        res.status(500).json({ message: "Internal server error." })
    }
})

router.get("/api/dashboard/:user_id", async (req, res) => {
    try {
        const { user_id } = req.params;
        if (!user_id) return res.status(400).json({ message: "User ID is requied." });

        const allTransactions = await sql`
        SELECT * FROM transactions WHERE user_id = ${user_id} ORDER BY created_at DESC`;

        // All incomes
        const incomes = allTransactions.filter(tx => tx.category === 'Income');

        // All expenses
        const expenses = allTransactions.filter(tx => tx.category === 'Expense');

        const totalIncome = incomes.reduce((sum, tx) => sum + Number(tx.amount), 0);
        const totalExpense = expenses.reduce((sum, tx) => sum + Number(tx.amount), 0);
        const balance = totalIncome - totalExpense;

        // folder wise transection
        const folderWiseBalance = {};

        allTransactions.forEach(tx => {
            const folder = tx.folder;

            if (!folderWiseBalance[folder]) {
                folderWiseBalance[folder] = { income: 0, expense: 0, balance: 0 };
            }

            if (tx.category === "Income") {
                folderWiseBalance[folder].income += Number(tx.amount);
            } else if (tx.category === "Expense") {
                folderWiseBalance[folder].expense += Number(tx.amount);
            }

            folderWiseBalance[folder].balance =
                folderWiseBalance[folder].income - folderWiseBalance[folder].expense;
        });

        let lastFive = allTransactions;
        if(allTransactions.length > 5){
            lastFive = allTransactions.slice(0, 5);
        }
        res.status(200).json({
            message:"Dashboard data get successfully.",
            totalIncome,
            totalExpense,
            balance,
            folderWiseBalance,
            lastFive
        });

    } catch (error) {
        console.log("Error deleting in this transactions.");
        console.log(error);
        res.status(500).json({ message: "Internal server error." })
    }
})
export default router;
import { useCallback, useState } from "react";
import { Alert } from "react-native";
const API_URL = "http://10.253.225.162:5001/api";
// const API_URL = "http://localhost:5001/api";

export const useTransactions = (userId) => {
    const [summery, setSummery] = useState({
        message: "",
        totalIncome: 0,
        totalExpense: 0,
        balance: 0,
        folderWiseBalance: {},
        lastFive: [],
    });

    const [loading, setLoading] = useState(false);

    const fetchSummery = useCallback(async () => {
        if (!userId) return; // ⬅️ don't fetch without userId

        setLoading(true);
        try {
            const response = await fetch(`${API_URL}/dashboard/${userId}`);
            const data = await response.json();
            if (response.status !== 200) {
                throw new Error("Failed to fetch transaction data.");
            }
            setSummery(data);
        } catch (error) {
            console.log("Error to fetch data.", error);
            Alert.alert("Error", error.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    }, [userId]);

    const deleteTransaction = async (id) => {
        try {
            const response = await fetch(`${API_URL}/transactions/delete/${id}`, {
                method: "DELETE",
            });
            const data = await response.json();
            if (response.status !== 200) {
                throw new Error("Failed to delete transaction data.");
            }
            fetchSummery();
        } catch (error) {
            console.log("Error to delete transaction.", error);
            Alert.alert("Error", error.message || "Something went wrong");
        }
    };

    return { summery, loading, fetchSummery, deleteTransaction };
};

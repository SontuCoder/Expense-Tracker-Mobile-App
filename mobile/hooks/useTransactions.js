import { useCallback, useState } from "react";
import { Alert } from "react-native";
const API_URL = "http://10.119.237.162:5001/api";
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

    const [folder, setFolders] = useState({});
    const [dream, setDream] = useState({});

    const [loading, setLoading] = useState(false);

    // Transaction level
    const fetchSummery = useCallback(async () => {
        if (!userId) return; // ⬅️ don't fetch without userId

        try {
            const response = await fetch(`${API_URL}/dashboard/${userId}`);
            const data = await response.json();
            if (response.status !== 200) {
                throw new Error("Failed to fetch transaction data.");
            }
            setSummery(data);
        } catch (error) {
            throw new Error("Failed to fetch transaction data.");
        } 
    }, [userId]);

    const deleteTransaction = async (id) => {
        try {
            const response = await fetch(`${API_URL}/transactions/delete/${id}`, {
                method: "DELETE",
            });
            const data = await response.json();
            if (response.status !== 201) {
                throw new Error("Failed to delete transaction data.");
            }
            await loadData();
        } catch (error) {
            Alert.alert("Error", "Failed to delete transaction data.");
        }
    };

    // Folder level

    const folderSubfolder = useCallback(async () => {
        if (!userId) return; 
        try {
            const response = await fetch(`${API_URL}/folder/folderDetails/${userId}`);
            const data = await response.json();
            if (response.status !== 200) {
                throw new Error("Failed to fetch folder data.");
            }
            setFolders(data);
        } catch (error) {
            throw new Error("Failed to fetch folder data.");
        }
    }, [userId]);

    const folderDreams = useCallback(async () => {
        if (!userId) return; 
        try {
            const response = await fetch(`${API_URL}/folder/dreams/${userId}`);
            const data = await response.json();
            if (response.status !== 200) {
                throw new Error("Failed to fetch dreams data.");
            }
            setDream(data);
        } catch (error) {
            throw new Error("Failed to fetch dreams data.");
        }
    }, [userId]);

    const deleteDream = async(id)=>{
    try {
        const response = await fetch(`${API_URL}/folder/deletedream/${id}`, {
            method: "DELETE",
        });
        const data = await response.json();
        if (response.status !== 201) {
            throw new Error("Failed to delete transaction data.");
        }
        await loadData();
    } catch (error) {
        Alert.alert("Error", "Failed to delete transaction data.");
    }
}

    // Load Data 

    const loadData = useCallback( async(req, res)=>{

        if(!userId) return;
        setLoading(true);
        try {
            await Promise.all([fetchSummery(), folderSubfolder(), folderDreams()]);
        } catch (error) {
            console.log("Error to loading data.", error);
            Alert.alert("Error", error.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    },[fetchSummery, folderSubfolder, folderDreams, userId])

    return { summery, folder, dream, loading, loadData, deleteTransaction, deleteDream };
};

export const API = API_URL;
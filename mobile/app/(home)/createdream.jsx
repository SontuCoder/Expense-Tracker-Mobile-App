import { View, Text, Alert, ActivityIndicator, TouchableOpacity, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { useUser } from '@clerk/clerk-expo';
import { useState } from 'react';
import { stylesCreate } from '../../assets/styles/create.style.js';
import { API } from '../../hooks/useTransactions.js';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../../context/useAppTheme.js';


const CreateScreen = () => {
    const router = useRouter();
    const { user } = useUser();
    const {COLORS} = useAppTheme();
    const styles = stylesCreate(COLORS);

    const [folder, setFolder] = useState("")
    const [amount, setAmount] = useState(0)
    const [title, setTitle] = useState("")
    const [isLoding, setIsLoading] = useState(false)

const CATEGORIES = [
    { id: "B1", name: "PNB (Saving)", icon: "wallet" },
    { id: "B2", name: "SBI (Investment & EMIs)", icon: "trending-up" },
    { id: "B3", name: "ICICI (Wants)", icon: "cart" },
    { id: "B4", name: "HDFC (Income)", icon: "cash" },
];

    const handleCreate = async () => {
        if (!title.trim()) return Alert.alert("Error", "Please enter a dream title");

        if (!amount || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
            Alert.alert("Error", "Please enter a valid amount");
            return;
        }

        if (!folder.trim()) return Alert.alert("Error", "Please select a folder");
        setIsLoading(true);

        try {
            const response = await fetch(`${API}/folder/adddream`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    user_id: user.id,
                    folder: folder.split(" ")[0],
                    dream:title,
                    amount:parseFloat(amount),
                }),
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to create dream");
            }

            Alert.alert("Success", "Dream created successfully");
            router.back();
        } catch (error) {
            Alert.alert("Error", error.message || "Failed to create dream");
            console.error("Error creating dream:", error);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <View style={styles.container}>
            {/* HEADER */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                    <Ionicons name="arrow-back" size={24} color={COLORS.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>New Transaction</Text>
                <TouchableOpacity
                    style={[styles.saveButtonContainer, isLoding && styles.saveButtonDisabled]}
                    onPress={handleCreate}
                    disabled={isLoding}
                >
                    <Text style={styles.saveButton}>{isLoding ? "Saving..." : "Save"}</Text>
                    {!isLoding && <Ionicons name="checkmark" size={18} color={COLORS.white} />}
                </TouchableOpacity>
            </View>

            <View style={styles.card}>

                {/* AMOUNT CONTAINER */}
                <View style={styles.amountContainer}>
                    <Text style={styles.currencySymbol}>₹</Text>
                    <TextInput
                        style={styles.amountInput}
                        placeholder="0.00"
                        placeholderTextColor={COLORS.textLight}
                        value={amount}
                        onChangeText={setAmount}
                        keyboardType="numeric"
                    />
                </View>

                {/* INPUT CONTAINER */}
                <View style={styles.inputContainer}>
                    <Ionicons
                        name="create-outline"
                        size={22}
                        color={COLORS.textLight}
                        style={styles.inputIcon}
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Transaction Title"
                        placeholderTextColor={COLORS.textLight}
                        value={title}
                        onChangeText={setTitle}
                    />
                </View>

                {/* TITLE */}
                <Text style={styles.sectionTitle}>
                    <Ionicons name="pricetag-outline" size={16} color={COLORS.text} /> Category
                </Text>

                <View style={styles.categoryGrid}>
                    {CATEGORIES.map((category) => (
                        <TouchableOpacity
                            key={category.id}
                            style={[
                                styles.categoryButton,
                                folder === category.name && styles.categoryButtonActive,
                            ]}
                            onPress={() => setFolder(category.name)}
                        >
                            <Ionicons
                                name={category.icon}
                                size={20}
                                color={folder === category.name ? COLORS.white : COLORS.text}
                                style={styles.categoryIcon}
                            />
                            <Text
                                style={[
                                    styles.categoryButtonText,
                                    folder === category.name && styles.categoryButtonTextActive,
                                ]}
                            >
                                {category.name}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>
            
            {isLoding && (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color={COLORS.primary} />
                </View>
            )}
        </View>
    );
};

export default CreateScreen;
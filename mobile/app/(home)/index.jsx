import { useUser } from '@clerk/clerk-expo'
import { useRouter } from 'expo-router';
import { Image } from "expo-image";
import { Alert, FlatList, RefreshControl, Text, TouchableOpacity, View } from 'react-native'
import { SignOutButton } from '../../components/SignOutButton.jsx'
import { useTransactions } from '../../hooks/useTransactions.js';
import { useEffect, useState } from 'react';
import PageLoader from '../../components/PageLoader.jsx';
import { stylesHome } from '../../assets/styles/home.style.js';
import { Ionicons } from "@expo/vector-icons";
import BalanceCart from '../../components/BalanceCart.jsx';
import FolderGrid from '../../components/FolderBox.jsx';
import { TransactionItem } from '../../components/TransactionItem.jsx';
import NoTransaction from '../../components/NoTransaction.jsx';
import { useAppTheme } from '../../context/useAppTheme.js';

export default function Page() {

    const { user, isLoaded } = useUser(); // Clerk gives isLoaded
    const router = useRouter();
    const [refreshing, setRefreshing] = useState(false);

    // Don’t call the hook until we have a user
    const { summery, loading, loadData, deleteTransaction } = useTransactions(user?.id);

    const onRefresh = async () => {
        setRefreshing(true);
        await loadData();
        setRefreshing(false)
    }

    const {COLORS, toggleTheme, isDark} = useAppTheme();
    const styles = stylesHome(COLORS);

    useEffect(() => {
        if (user?.id) {
            loadData();
        }
    }, [user?.id, loadData]);
    // console.log(summery);

    const handleDelete = (id) => {
        Alert.alert("Delete Transaction", "Are you sure to delete this transaction?", [
            { text: "Cancle", style: "cancel" },
            { text: "Delete", style: "destructive", onPress: () => deleteTransaction(id) }
        ]);
    }

    if ((!isLoaded || loading) && !refreshing) return <PageLoader />;

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <View style={styles.header}>
                    <View style={styles.headerLeft}>
                        <Image source={require("../../assets/images/(Purple) - Money dollar coins.png")}
                            style={styles.headerLogo}
                            contentFit='contain' />
                        <View style={styles.welcomeContainer}>
                            <TouchableOpacity style={styles.addButton} onPress={() => router.push("/create")}>
                            <Ionicons name="add" size={20} color="#fff" />
                            <Text style={styles.addButtonText}>Add</Text>
                        </TouchableOpacity>
                        </View>
                    </View>
                    <View style={styles.headerRight}>
                        <TouchableOpacity onPress={toggleTheme} style={styles.themeMode}>
                                <Ionicons
                                    name={isDark ? "moon" : "sunny"}
                                    size={24}
                                    color="#f9f9f9"
                                />
                            </TouchableOpacity>
                        <SignOutButton />
                    </View>
                </View>
                <BalanceCart summery={{
                    balance: summery.balance,
                    expense: summery.totalExpense,
                    income: summery.totalIncome
                }} />
            </View>

            <FlatList
                style={styles.transactionsList}
                contentContainerStyle={styles.transactionsListContent}
                data={summery?.lastFive}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => (
                    <TransactionItem key={item?.id} item={item} onDelete={handleDelete} />
                )}
                ListEmptyComponent={<NoTransaction />}
                ListHeaderComponent={<FolderGrid keyExtractor={summery?.folderWiseBalance?.id} folder={summery?.folderWiseBalance} />}
                showsVerticalScrollIndicator={false}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
            />
        </View>
    )
}

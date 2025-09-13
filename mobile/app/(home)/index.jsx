import { useUser } from '@clerk/clerk-expo'
import { useRouter } from 'expo-router';
import { Image } from "expo-image";
import { Alert, FlatList, RefreshControl, Text, TouchableOpacity, View } from 'react-native'
import { SignOutButton } from '../../components/SignOutButton.jsx'
import { useTransactions } from '../../hooks/useTransactions.js';
import { useEffect, useState } from 'react';
import PageLoader from '../../components/PageLoader.jsx';
import { styles } from '../../assets/styles/home.style.js';
import { Ionicons } from "@expo/vector-icons";
import BalanceCart from '../../components/BalanceCart.jsx';
import FolderGrid from '../../components/FolderBox.jsx';
import { TransactionItem } from '../../components/TransactionItem.jsx';
import NoTransaction from '../../components/NoTransaction.jsx';


export default function Page() {
    const { user, isLoaded } = useUser(); // Clerk gives isLoaded
    const router = useRouter();
    const [refreshing, setRefreshing] = useState(false);


    // Don’t call the hook until we have a user
    const { summery, folder, dream, loading, loadData, deleteTransaction } = useTransactions(user?.id);

    const onRefresh = async()=>{
        setRefreshing(true);
        await loadData();
        setRefreshing(false)
    }

    useEffect(() => {
        if (user?.id) {
            loadData();
        }
    }, [user?.id, loadData]);
    // console.log(summery);
    // console.log(folder);
    // console.log(dream);

    const handleDelete = (id) => {
        Alert.alert("Delete Transaction", "Are you sure to delete this transaction?",[
            {text:"Cancle", style:"cancel"},
            {text:"Delete", style:"destructive", onPress:()=>deleteTransaction(id)}
        ]);
    }
    
    if ((!isLoaded || loading) && !refreshing ) return <PageLoader />;

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <View style={styles.header}>
                    <View style={styles.headerLeft}>
                        <Image source={require("../../assets/images/(Purple) - Money dollar coins.png")}
                            style={styles.headerLogo}
                            resizeMode='contain' />
                        <View style={styles.welcomeContainer}>
                            <Text style={styles.welcomeText}>Welcome,</Text>
                            <Text style={styles.usernameText}>{user?.emailAddresses[0]?.emailAddress.split("@")[0]}</Text>
                        </View>
                    </View>
                    <View style={styles.headerRight}>
                        <TouchableOpacity style={styles.addButton} onPress={() => router.push("/create")}>
                            <Ionicons name="add" size={20} color="#fff" />
                            <Text style={styles.addButtonText}>Add</Text>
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
                    <TransactionItem item={item} onDelete={handleDelete} />
                )}
                ListEmptyComponent={<NoTransaction />}
                ListHeaderComponent={<FolderGrid />}
                showsVerticalScrollIndicator={false}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh}/> }
            />
        </View>
    )
}

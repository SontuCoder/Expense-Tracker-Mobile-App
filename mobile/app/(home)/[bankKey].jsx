import { View, Text, TouchableOpacity, RefreshControl, FlatList } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { stylesFolder } from "../../assets/styles/folder.style.js";
import { useAppTheme } from "../../context/useAppTheme.js";
import { stylesHome } from "../../assets/styles/home.style.js";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useTransactions } from "../../hooks/useTransactions.js";
import { useUser } from "@clerk/clerk-expo";
import { useEffect } from "react";
import PageLoader from "../../components/PageLoader.jsx";
import { Image } from "expo-image";
import BalanceCart from "../../components/BalanceCart.jsx";
import { TransactionItem } from "../../components/TransactionItem.jsx";
import NoTransaction from "../../components/NoTransaction.jsx";


export default function FolderPage() {
  const { user, isLoaded } = useUser();
  const { loadData, folder, dream, loading, summery, deleteDream } = useTransactions(user?.id);

  const CATEGORIES = [
    { id: "B1", name: "PNB (Saving)", icon: "wallet" },
    { id: "B2", name: "SBI (Investment & EMIs)", icon: "trending-up" },
    { id: "B3", name: "ICICI (Wants)", icon: "cart" },
    { id: "B4", name: "HDFC (Income)", icon: "cash" },
  ];

  const { bankKey } = useLocalSearchParams();
    const [refreshing, setRefreshing] = useState(false);
  

  useEffect(() => {
    if (user?.id) {
      loadData();
    }
  }, [user?.id, loadData]);
  // console.log(folder, dream)
  // console.log()
  // console.log()

      const handleDelete = (id) => {
          Alert.alert("Delete Dream", "Are you sure to delete this dream?", [
              { text: "Cancle", style: "cancel" },
              { text: "Delete", style: "destructive", onPress: () => deleteDream(id) }
          ]);
      }

      const onRefresh = async () => {
        setRefreshing(true);
        await loadData();
        setRefreshing(false)
    }
  
  const { COLORS } = useAppTheme();
  const styleFolder = stylesFolder(COLORS);
  const styleHome = stylesHome(COLORS);
  
  const result = CATEGORIES.find(item => item.name.includes(bankKey));
  if (!isLoaded || loading) return <PageLoader />;
  
  return (
    <View style={styleHome.container}>
      {/* HEADER */}
              <View style={styleHome.content}>
                <View style={styleHome.header}>
                    <View style={styleHome.headerLeft}>
                  <TouchableOpacity onPress={() => router.back()}>
                    <Ionicons name="arrow-back" size={24} color={COLORS.text} />
                </TouchableOpacity>
                        <View style={{marginLeft:10}}>
                          <Text style={[styleHome.headerTitle,{textDecorationLine: "underline", 
                    textDecorationStyle: "dashed"}]}>{bankKey}</Text>
                        <Text style={styleHome.sectionTitle}>{result.name.split("(")[1].split(")")[0]}</Text>
                        </View>
                    </View>
                            <TouchableOpacity style={styleHome.addButton} onPress={() => router.push("/create")}>
                            <Ionicons name="add" size={20} color="#fff" />
                            <Text style={styleHome.addButtonText}>Add</Text>
                        </TouchableOpacity>
                </View>
                <BalanceCart summery={{
                    balance: isNaN(summery.folderWiseBalance?.[bankKey]?.balance) ? 0 : summery.folderWiseBalance?.[bankKey]?.balance,
                    expense: isNaN(summery.folderWiseBalance[bankKey]?.expense) ? 0 : summery.folderWiseBalance[bankKey]?.expense,
                    income: isNaN(summery.folderWiseBalance[bankKey]?.income) ? 0 : summery.folderWiseBalance[bankKey]?.income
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
                showsVerticalScrollIndicator={false}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
            />
    </View>
  );
}

import { router } from "expo-router";
import { stylesHome } from "../assets/styles/home.style.js";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { useAppTheme } from "../context/useAppTheme.js";
import { Ionicons } from "@expo/vector-icons";

const CATEGORIES = [
    { id: "B1", name: "PNB (Saving)", icon: "wallet" },
    { id: "B2", name: "SBI (Investment & EMIs)", icon: "trending-up" },
    { id: "B3", name: "ICICI (Wants)", icon: "cart" },
    { id: "B4", name: "HDFC (Income)", icon: "cash" },
];

export default function FolderList(folder) {
    const {COLORS} = useAppTheme();
    const styles = stylesHome(COLORS);

    const renderItem = ({ item }) => {
        
        const bankKey = item.name.split(" ")[0];
        const data = folder["folder"][bankKey] || {};

        return (
            <TouchableOpacity
                style={styles.folderContainer}
                onPress={()=>router.push(`/${bankKey}`)}
            >
                {/* Icon */}
                <Ionicons name={item.icon} size={24} style={styles.balanceAmount} />
                <View style={{marginLeft:20}}>
                    <Text style={styles.folderCardName}>{item.name}</Text>
                    <Text style={styles.folderCardBalance}>
                        Balance: ₹{data.balance ?? 0}
                    </Text>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <FlatList
            data={CATEGORIES}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={{ padding: 16 }}
            ListFooterComponent={<View style={{margin:10, paddingLeft:10}}>
                <Text style={[styles.headerTitle, { 
                    textDecorationLine: "underline", 
                    textDecorationStyle: "dashed", }]}>Transactions :</Text>
            </View>}
            ListHeaderComponent = {<View style={{margin:10, paddingLeft:10}}>
                <Text style={[styles.headerTitle, { 
                    textDecorationLine: "underline", 
                    textDecorationStyle: "dashed", }]}>Folders :</Text>
            </View>}
        />
    );
}
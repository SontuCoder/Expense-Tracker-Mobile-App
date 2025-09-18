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

export default function FolderList({folders, totalAmount}) {
    const {COLORS} = useAppTheme();
    const styles = stylesHome(COLORS);
    // console.log(folders)
    
    const renderItem = ({ item }) => {
        const data = folders;

        return (
            <TouchableOpacity
                style={styles.folderContainer}
            >
                {/* Icon */}
                <Ionicons name="car" size={24} style={styles.balanceAmount} />
                <View style={{marginLeft:20}}>
                    <Text style={styles.folderCardName}>{item.subfol}</Text>
                    <Text style={[styles.folderCardBalance,{color: COLORS.income}]}>
                        Balance: ₹ {Math.abs(parseFloat(totalAmount)* parseFloat(item?.per) * 0.01).toFixed(2) ?? 0}
                    </Text>
                </View>
                <Text style={[styles.balanceTitle,{marginLeft:20}]}>{Math.abs(parseFloat(item?.per)).toFixed(0)} %</Text>
            </TouchableOpacity>
        );
    };

    return (
        <FlatList
            data={folders}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={{ padding: 16 }}
            ListHeaderComponent = {<View style={{margin:10, paddingLeft:10}}>
                <Text style={[styles.headerTitle, { 
                    textDecorationLine: "underline", 
                    textDecorationStyle: "dashed", }]}>Categories :</Text>
            </View>}
            ListFooterComponent = {<View style={{margin:10, paddingLeft:10}}>
                <Text style={[styles.headerTitle, { 
                    textDecorationLine: "underline", 
                    textDecorationStyle: "dashed", }]}>Dreams :</Text>
            </View>}
        />
    );
}
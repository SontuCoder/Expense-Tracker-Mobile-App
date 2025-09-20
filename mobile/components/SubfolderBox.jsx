import { stylesHome } from "../assets/styles/home.style.js";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { useAppTheme } from "../context/useAppTheme.js";
import { Ionicons } from "@expo/vector-icons";

const CATEGORIES = [
    { id: "C1", name: "Cloth", icon: "shirt-outline" },
    { id: "C2", name: "Home Utilities", icon: "home-outline" },
    { id: "C3", name: "Tours", icon: "airplane-outline" },
    { id: "C4", name: "Future Wants", icon: "flag-outline" },
    { id: "C5", name: "Emergency Fund", icon: "alert-circle-outline" },
    { id: "C6", name: "EMI", icon: "card-outline" },
    { id: "C7", name: "Mutual Fund", icon: "stats-chart-outline" },
    { id: "C8", name: "Insurance", icon: "shield-checkmark-outline" },
    { id: "C9", name: "Food", icon: "restaurant-outline" },
    { id: "C10", name: "House Maintenance", icon: "construct-outline" },
];

export default function FolderList({folders, totalAmount}) {
    const {COLORS} = useAppTheme();
    const styles = stylesHome(COLORS);
    // console.log(folders)

    const getIconByName = (categoryName) => {
        const category = CATEGORIES.find((item) => item?.name.toLowerCase().trim() === categoryName.toLowerCase());
        return category ? category?.icon : "ellipsis-horizontal-outline";
    };
    
    const renderItem = ({ item }) => {
        const data = folders;

        return (
            <TouchableOpacity
                style={styles.folderContainer}
            >
                {/* Icon */}
                <Ionicons name={getIconByName(item?.subfol)} size={24} style={styles.balanceAmount} />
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
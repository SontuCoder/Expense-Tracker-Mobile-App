import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { stylesHome } from "../assets/styles/home.style.js";
import { useAppTheme } from "../context/useAppTheme.js";

const CATEGORIES = [
    { id: "D1", name: "Computer", icon: "desktop-outline" },
    { id: "D2", name: "Laptop", icon: "laptop-outline" },
    { id: "D3", name: "Phone", icon: "phone-portrait-outline" },
    { id: "D4", name: "House", icon: "home-outline" },
    { id: "D5", name: "Car", icon: "car-sport-outline" },
    { id: "D6", name: "Bike", icon: "bicycle-outline" },
];



export const DreamItem = ({ item, onDelete })=>{
        const {COLORS} = useAppTheme();
        const styles = stylesHome(COLORS);

        const getIconByName = (categoryName) => {
            const category = CATEGORIES.find((item) => item?.name.toLowerCase().trim() === categoryName.toLowerCase().trim());
            return category ? category?.icon : "ellipsis-horizontal-outline";
        };
    
    return (
        <View style={styles.transactionCard} key={item?.id}>
            <TouchableOpacity style={styles.transactionContent}>
                <View style={styles.categoryIconContainer}>
                    <Ionicons name={getIconByName(item?.dream)} size={22} color={COLORS.dream}/>
                </View>
                <View style={styles.transactionLeft}>
                    <Text style={styles.transactionTitle}>{item?.dream}</Text>
                </View>
                <View style={styles.transactionRight}>
                    <Text
                        style={[styles.transactionAmount, {color: COLORS.income }]}>
                            {Math.abs(parseFloat(item.amount)).toFixed(2)}
                        </Text>
                </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.deleteButton} onPress={()=>onDelete(item.id)}>
                <Ionicons name="trash-outline" size={20} color={COLORS.expense}/>
            </TouchableOpacity>
        </View>
    )
}


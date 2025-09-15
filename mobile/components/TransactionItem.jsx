import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { stylesHome } from "../assets/styles/home.style.js";
// import { COLORS } from "../constants/colors.js";
import { formatDate } from "../libs/utils.js";
import { useAppTheme } from "../context/useAppTheme.js";


const CATEGORY_ICON = {
    Income: "cash",
    Expense: "receipt"
}

export const TransactionItem = ({ item, onDelete })=>{
    const {COLORS, toggleTheme} = useAppTheme();
        const styles = stylesHome(COLORS);
    const isIcome = ( item?.category === "Income" );
    const iconName = CATEGORY_ICON[item?.category]
    
    return (
        <View style={styles.transactionCard} key={item?.id}>
            <TouchableOpacity style={styles.transactionContent}>
                <View style={styles.categoryIconContainer}>
                    <Ionicons name={iconName} size={22} color={isIcome ? COLORS.income : COLORS.expense}/>
                </View>
                <View style={styles.transactionLeft}>
                    <Text style={styles.transactionTitle}>{item?.title}</Text>
                    <Text style={styles.transactionCategory}>{item?.folder}</Text>
                </View>
                <View style={styles.transactionRight}>
                    <Text
                        style={[styles.transactionAmount, {color: isIcome ? COLORS.income : COLORS.expense }]}>
                            {isIcome ? "+" : "-"} {Math.abs(parseFloat(item.amount)).toFixed(2)}
                        </Text>
                        <Text style={styles.transactionDate}>{formatDate(item.created_at)}</Text>
                </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.deleteButton} onPress={()=>onDelete(item.id)}>
                <Ionicons name="trash-outline" size={20} color={COLORS.expense}/>
            </TouchableOpacity>
        </View>
    )
}


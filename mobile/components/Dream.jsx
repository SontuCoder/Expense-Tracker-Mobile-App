import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { stylesHome } from "../assets/styles/home.style.js";
import { useAppTheme } from "../context/useAppTheme.js";

export const DreamItem = ({ item, onDelete })=>{
        const {COLORS} = useAppTheme();
        const styles = stylesHome(COLORS);
    
    return (
        <View style={styles.transactionCard} key={item?.id}>
            <TouchableOpacity style={styles.transactionContent}>
                <View style={styles.categoryIconContainer}>
                    <Ionicons name="star" size={22} color={"#FFDF00"}/>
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


import { router } from "expo-router";
import { styles } from "../assets/styles/home.style.js";
import { View, Text, FlatList, TouchableOpacity } from "react-native";

const items = [
    { id: "1", name: "Box 1" },
    { id: "2", name: "Box 2" },
    { id: "3", name: "Box 3" },
    { id: "4", name: "Box 4" },
];

export default function FolderGrid() {
    return (
        <View style={styles.folderContainer}>
            <FlatList
                data={items}
                keyExtractor={(item) => item.id}
                numColumns={2}
                columnWrapperStyle={styles.FolderRow}
                renderItem={({ item }) => (
                    <TouchableOpacity style={styles.FolderBox} onPress={()=>router.push("/folder")}>
                        <Text>{item.name}</Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}


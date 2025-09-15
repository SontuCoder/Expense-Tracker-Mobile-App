import { View, Text, TouchableOpacity } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { stylesFolder } from "../../assets/styles/folder.style.js";
import { useAppTheme } from "../../context/useAppTheme.js";
import { stylesHome } from "../../assets/styles/home.style.js";
import { Ionicons } from "@expo/vector-icons";

export default function FolderPage() {
  const { bankKey } = useLocalSearchParams();

  const {COLORS} = useAppTheme();
  const styleFolder = stylesFolder(COLORS);
  const styleHome = stylesHome(COLORS);

  return (
    <View style={styleHome.container}>
      {/* HEADER */}
      <View style={styleFolder.folderHeader}>
          <TouchableOpacity style={styleFolder.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color={COLORS.text} />
          </TouchableOpacity>
          <Text style={styleHome.headerTitle}>New Transaction</Text>
      </View>
    </View>
  );
}

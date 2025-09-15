import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {COLORS} from "../constants/colors.js"
import { useAppTheme } from "../context/useAppTheme.js";

const SafeScreen = ({children})=>{
    const insets = useSafeAreaInsets();
    const {COLORS, toggleTheme} = useAppTheme();
    
    return (
        <View style={{paddingTop: insets.top, flex:1, backgroundColor: COLORS.background}}>
            {children}
        </View>
    )
}

export default SafeScreen;
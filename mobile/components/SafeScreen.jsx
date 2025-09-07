import { View, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {COLORS} from "../constants/colors.js"

const SafeScreen = ({children})=>{
    const insets = useSafeAreaInsets();
    
    return (
        <View style={{paddingTop: insets.top, flex:1, backgroundColor: COLORS.background}}>
            <Text>Safe Screen</Text>
            {children}
        </View>
    )
}

export default SafeScreen;
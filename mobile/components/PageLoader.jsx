import { ActivityIndicator, View } from "react-native";
import { useAppTheme } from "../context/useAppTheme";
import { stylesHome } from "../assets/styles/home.style";
// import { styles } from "../assets/styles/home.style.js"
// import { COLORS } from "../constants/colors.js";



const PageLoader = ()=>{
    const {COLORS} = useAppTheme();
    const styles = stylesHome(COLORS);
    return(
        <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={COLORS.primary}/>
        </View>
    )
};

export default PageLoader;
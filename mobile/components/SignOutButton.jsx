import { useClerk } from '@clerk/clerk-expo'
import * as Linking from 'expo-linking'
import { Alert, Text, TouchableOpacity } from 'react-native';
import { stylesHome } from '../assets/styles/home.style.js';
import { Ionicons } from '@expo/vector-icons';
import { stylesAuth } from '../assets/styles/auth.style.js';
import { useAppTheme } from '../context/useAppTheme.js';
// import { COLORS } from '../constants/colors.js';

export const SignOutButton = () => {
    const {COLORS} = useAppTheme();
    const styles = stylesHome(COLORS);

    const { signOut } = useClerk()
    const handleSignOut = async () => {
        Alert.alert("Logout","Are you sure to logout?",[
            { text:"Cancel", style: "cancel"},
            {
                text: 'Logout', style:"destructive", onPress:signOut
            }
        ])
    }
    return (
        <TouchableOpacity style={styles.logoutButton} onPress={handleSignOut}>
            <Ionicons name="log-out-outline" color={COLORS.text} size={22} />
        </TouchableOpacity>
    )
}
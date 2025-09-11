import { SignedIn, SignedOut, useUser } from '@clerk/clerk-expo'
import { Link, router, useRouter } from 'expo-router';
import { Image } from "expo-image";
import { Text, TouchableOpacity, View } from 'react-native'
import { SignOutButton } from '../../components/SignOutButton.jsx'
import { useTransactions } from '../../hooks/useTransactions.js';
import { useEffect } from 'react';
import PageLoader from '../../components/PageLoader.jsx';
import { styles } from '../../assets/styles/home.style.js';
import { Ionicons } from "@expo/vector-icons";


export default function Page() {
    const { user, isLoaded } = useUser(); // Clerk gives isLoaded
    const router = useRouter();

    // Don’t call the hook until we have a user
    const { summery, loading, fetchSummery, deleteTransaction } = useTransactions(user?.id);

    useEffect(() => {
        if (user?.id) {
            fetchSummery();
        }
    }, [user?.id, fetchSummery]);

    if (!isLoaded || loading) return <PageLoader />;

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <View style={styles.header}>
                    <View style={styles.headerLeft}>
                        <Image source={require("../../assets/images/(Purple) - Money dollar coins.png")}
                        style={styles.headerLogo}
                        resizeMode='contain'/>
                        <View style={styles.welcomeContainer}>
                            <Text style={styles.welcomeText}>Welcome,</Text>
                            <Text style={styles.usernameText}>{user?.emailAddresses[0]?.emailAddress.split("@")[0]}</Text>
                        </View>
                    </View>
                    <View style={styles.headerRight}>
                        <TouchableOpacity style={styles.addButton} onPress={()=>router.push("/create")}>
                            <Ionicons name="add" size={20} color="#fff"/>
                            <Text style={styles.addButtonText}>Add</Text>
                        </TouchableOpacity>
                        <SignOutButton/>
                    </View>
                </View>
                
            </View>
        </View>
    )
}

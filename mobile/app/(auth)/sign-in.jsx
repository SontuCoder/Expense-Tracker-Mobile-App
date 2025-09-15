import { useSignIn } from '@clerk/clerk-expo'
import { useRouter } from 'expo-router'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Image } from "expo-image";
import { Link } from "expo-router";
// import { styles } from "../../assets/styles/auth.style.js"
// import { COLORS } from '../../constants/colors.js';
import { Ionicons } from "@expo/vector-icons";
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { stylesAuth } from '../../assets/styles/auth.style';
import { useAppTheme } from '../../context/useAppTheme';

export default function Page() {
    const { signIn, setActive, isLoaded } = useSignIn()
    const router = useRouter()

    const [emailAddress, setEmailAddress] = React.useState('')
    const [password, setPassword] = React.useState('')
    const [error, setError] = React.useState("");

    const {COLORS, toggleTheme} = useAppTheme();
    const styles = stylesAuth(COLORS);

    // Handle the submission of the sign-in form
    const onSignInPress = async () => {
        if (!isLoaded) return

        try {
            const signInAttempt = await signIn.create({
                identifier: emailAddress,
                password,
            })
            if (signInAttempt.status === 'complete') {
                await setActive({ session: signInAttempt.createdSessionId })
                router.replace('/')
            } else {
                setError(JSON.stringify(signInAttempt, null, 2));
                console.error(JSON.stringify(signInAttempt, null, 2))
            }
        } catch (err) {
            setError(JSON.stringify(err.errors[0]?.message || "Some thing went wrong.", null, 2));
            console.error(JSON.stringify(err, null, 2))
        }
    }

    return (
        <KeyboardAwareScrollView
            contentContainerStyle={{ flexGrow: 1 }}
            enableAutomaticScroll={true}
            enableOnAndroid={true}
            style={{ flex: 1 }}
            extraHeight={150}
        >
            <View
                style={styles.container}>
                <Image source={require("../../assets/images/(Purple) - Contract agreement deal (1).png")} style={styles.illustration} />

                {error ? (
                    <View style={styles.errorBox}>
                        <Ionicons name="alert-circle" size={20} color={COLORS.expense} />
                        <Text style={styles.errorText}>{error}</Text>
                        <TouchableOpacity onPress={() => setError("")}>
                            <Ionicons name="close" size={20} color={COLORS.textLight} />
                        </TouchableOpacity>
                    </View>
                ) : null}

                <Text style={styles.title}>Welcome Back</Text>
                <TextInput
                    autoCapitalize="none"
                    value={emailAddress}
                    placeholder="Enter email"
                    onChangeText={(emailAddress) => setEmailAddress(emailAddress)} 
                    style={[styles.input, error && styles.errorInput]}
                    placeholderTextColor="#9A8478"
                />
                <TextInput
                    value={password}
                    placeholder="Enter password"
                    secureTextEntry={true}
                    onChangeText={(password) => setPassword(password)} 
                    style={[styles.input, error && styles.errorInput]}
                    placeholderTextColor="#9A8478"
                />

                <TouchableOpacity style={styles.button} onPress={onSignInPress}>
                    <Text style={styles.buttonText}>Continue</Text>
                </TouchableOpacity>
                <View style={styles.footerContainer}>
                    <Text style={styles.footerText}>First time?</Text>
                    <Link href={"/sign-up"}>
                        <Text style={styles.linkText}>Sign Up</Text>
                    </Link>
                </View>
            </View>
        </KeyboardAwareScrollView>
    )
}
import * as React from 'react'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'
import { useSignUp } from '@clerk/clerk-expo';
import { Image } from "expo-image";
import { useRouter } from 'expo-router';
import {styles, stylesAuth} from "../../assets/styles/auth.style.js" 
import { COLORS } from '../../constants/colors.js';
import { Ionicons } from "@expo/vector-icons";
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useAppTheme } from '../../context/useAppTheme.js';

export default function SignUpScreen() {
    const { isLoaded, signUp, setActive } = useSignUp()
    const router = useRouter()

    const [emailAddress, setEmailAddress] = React.useState('')
    const [password, setPassword] = React.useState('')
    const [pendingVerification, setPendingVerification] = React.useState(false)
    const [code, setCode] = React.useState('');
    const [error, setError] = React.useState("");

    const {COLORS, toggleTheme} = useAppTheme();
    const styles = stylesAuth(COLORS);


    // Handle submission of sign-up form
    const onSignUpPress = async () => {
        if (!isLoaded) return
        try {
            await signUp.create({
                emailAddress,
                password,
            })
            await signUp.prepareEmailAddressVerification({ strategy: 'email_code' })
            setPendingVerification(true)
        } catch (err) {
            setError(JSON.stringify(err.errors[0]?.message || "Some thing went wrong.", null, 2));
            console.error(JSON.stringify(err, null, 2))
        }
    }

    // Handle submission of verification form
    const onVerifyPress = async () => {
        if (!isLoaded) return

        try {
            // Use the code the user provided to attempt verification
            const signUpAttempt = await signUp.attemptEmailAddressVerification({
                code,
            })
            if (signUpAttempt.status === 'complete') {
                await setActive({ session: signUpAttempt.createdSessionId })
                router.replace('/')
            } else {
                setError(JSON.stringify(signUpAttempt, null, 2));
                console.error(JSON.stringify(signUpAttempt, null, 2))
            }
        } catch (err) {
            setError(JSON.stringify(err.errors[0]?.message || "Some thing went wrong.", null, 2));
            console.error(JSON.stringify(err, null, 2))
        }
    }

    if (pendingVerification) {
        return (
            <View style={styles.verificationContainer}>
                <Text style={styles.verificationTitle}>Verify your email</Text>
                {error?(
                    <View style={styles.errorBox}>
                        <Ionicons name="alert-circle" size={20} color={COLORS.expense}/>
                        <Text style={styles.errorText}>{error}</Text>
                        <TouchableOpacity onPress={()=>setError("")}>
                            <Ionicons name="close" size={20} color={COLORS.textLight}/>
                        </TouchableOpacity>
                    </View>
                ):null}


                <TextInput
                    value={code}
                    placeholder="Enter your verification code"
                    placeholderTextColor="#9A8478"
                    onChangeText={(code) => setCode(code)}
                    style={[styles.verificationInput, error && styles.errorInput]}
                />
                <TouchableOpacity onPress={onVerifyPress} style={styles.button}>
                    <Text  style={styles.buttonText}>Verify</Text>
                </TouchableOpacity>
            </View>
        )
    }

    return (
        <KeyboardAwareScrollView
        contentContainerStyle={{ flexGrow:1 }}
        enableAutomaticScroll={true}
        enableOnAndroid={true}
        style={{flex:1}}
        extraHeight={150}
        >
        <View style={styles.container}>
            <Image source={require("../../assets/images/(Purple) - Transferred cryptocurrencies wallet.png")} style={styles.illustration}/>
            {error?(
                    <View style={styles.errorBox}>
                        <Ionicons name="alert-circle" size={20} color={COLORS.expense}/>
                        <Text style={styles.errorText}>{error}</Text>
                        <TouchableOpacity onPress={()=>setError("")}>
                            <Ionicons name="close" size={20} color={COLORS.textLight}/>
                        </TouchableOpacity>
                    </View>
                ):null}

                <Text style={styles.title}>Create an Account</Text>
                <TextInput
                    autoCapitalize="none"
                    value={emailAddress}
                    placeholder="Enter email"
                    onChangeText={(email) => setEmailAddress(email)}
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
                <TouchableOpacity style={styles.button} onPress={onSignUpPress}>
                    <Text style={styles.buttonText}>Continue</Text>
                </TouchableOpacity>
                <View style={styles.footerContainer}>
                    <Text style={styles.footerText}>Already have an account?</Text>
                    <TouchableOpacity onPress={()=> router.back()}>
                        <Text style={styles.linkText}>Sign In</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </KeyboardAwareScrollView>
    )
}
import SafeScreen from '../components/SafeScreen.jsx';
import { ClerkProvider } from '@clerk/clerk-expo'
import { Slot } from 'expo-router'
import { tokenCache } from '@clerk/clerk-expo/token-cache'


const _layout = () => {
    return (
        <ClerkProvider tokenCache={tokenCache}>
            <SafeScreen>
                <Slot />
            </SafeScreen>
        </ClerkProvider>
    )
}

export default _layout
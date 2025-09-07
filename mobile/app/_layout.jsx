import SafeScreen from '../components/SafeScreen.jsx';
import { Stack } from 'expo-router'


const _layout = () => {
    return (
        <SafeScreen>
            <Stack screenOptions={{ headerShown: false }} />
        </SafeScreen>
    )
}

export default _layout
import SafeScreen from '../components/SafeScreen.jsx';
import { ClerkProvider } from '@clerk/clerk-expo';
import { Slot } from 'expo-router';
import { tokenCache } from '@clerk/clerk-expo/token-cache';
import { StatusBar } from 'expo-status-bar';
import { ThemeProvider, useAppTheme } from '../context/useAppTheme.js';

function AppLayoutInner() {
    const { COLORS } = useAppTheme();
    return (
        <>
            <SafeScreen>
                <Slot />
            </SafeScreen>
            <StatusBar style={COLORS.statusbar} />
        </>
    );
}

export default function Layout() {
    return (
        <ClerkProvider tokenCache={tokenCache}>
            <ThemeProvider>
                <AppLayoutInner />
            </ThemeProvider>
        </ClerkProvider>
    );
}

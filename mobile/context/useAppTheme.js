import React, { createContext, useContext, useState, useEffect } from "react";
import { useColorScheme } from "react-native";
import { THEMES } from "../constants/colors"; // your color constants

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const systemScheme = useColorScheme(); // "light" | "dark"
    const [isDark, setIsDark] = useState(systemScheme === "dark");

    // Keep sync with system theme
    useEffect(() => {
        setIsDark(systemScheme === "dark");
    }, [systemScheme]);

    const toggleTheme = () => setIsDark((prev) => !prev);

    const COLORS = isDark ? THEMES.dark : THEMES.light;

    return (
        <ThemeContext.Provider value={{ COLORS, isDark, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

// custom hook
export const useAppTheme = () => useContext(ThemeContext);

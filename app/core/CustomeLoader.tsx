import React, { memo } from "react";
import { ActivityIndicator, View, StyleSheet } from "react-native";
import { useUIStore } from "@store/UIStore";
import { darkTheme, lightTheme } from "@theme/colors";

interface CustomeLoaderProps {
    size?: "small" | "large" | number;
    color?: string;
}

const CustomeLoader: React.FC<CustomeLoaderProps> = ({ size = "large", color }) => {
    const { theme } = useUIStore();
    const currentTheme = theme === "dark" ? darkTheme : lightTheme;

    return (
        <View style={styles.container}>
            <ActivityIndicator size={size} color={color ?? currentTheme.accentPrimary} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
});

export default memo(CustomeLoader);

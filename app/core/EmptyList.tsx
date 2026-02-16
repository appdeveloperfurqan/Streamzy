import React, { memo } from "react";
import { StyleSheet, View, ViewStyle, StyleProp } from "react-native";
import AppText, { Variant } from "./AppText";
import { hp, wp } from "@theme/spacing";
import { useUIStore } from "@store/UIStore";
import { darkTheme, lightTheme } from "@theme/colors";

type EmptyListProps = {
    title: string;
    style?: StyleProp<ViewStyle>;
};

const EmptyList: React.FC<EmptyListProps> = ({ title, style }) => {
    const { theme } = useUIStore();
    const currentTheme = theme === "dark" ? darkTheme : lightTheme;

    return (
        <View style={[styles.container, style]}>
            <AppText
                variant={Variant.bodyMedium}
                color={currentTheme.textSecondary}
                style={styles.text}
            >
                {title}
            </AppText>
        </View>
    );
};

export default memo(EmptyList);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingTop: hp(2),
        paddingHorizontal: wp(4),
    },
    text: {
        textAlign: "center",
    },
});

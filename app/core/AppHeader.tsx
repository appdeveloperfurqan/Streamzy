import React, { ReactNode } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import AppText, { Variant } from './AppText';
import { hp, wp } from '@theme/spacing';
import { useUIStore } from '@store/UIStore';
import { darkTheme, lightTheme } from '@theme/colors';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

interface AppHeaderProps {
    title: string;
    showBackButton?: boolean;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    onBackPress?: () => void;
}

const AppHeader: React.FC<AppHeaderProps> = ({
    title,
    showBackButton = false,
    leftIcon,
    rightIcon,
    onBackPress
}) => {
    const { theme } = useUIStore();
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;
    const router = useRouter();

    const handleBack = () => {
        if (onBackPress) {
            onBackPress();
        } else {
            router.back();
        }
    };

    return (
        <View style={[styles.container, { borderBottomColor: currentTheme.border }]}>
            <View style={styles.leftContainer}>
                {showBackButton ? (
                    <TouchableOpacity onPress={handleBack} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color={currentTheme.textPrimary} />
                    </TouchableOpacity>
                ) : leftIcon}
            </View>

            <AppText
                variant={Variant.h1}
                color={currentTheme.accentPrimary}
                numberOfLines={1}
                style={styles.title}
            >
                {title}
            </AppText>

            <View style={styles.rightContainer}>
                {rightIcon}
            </View>
        </View>
    );
};

export default AppHeader;

const styles = StyleSheet.create({
    container: {
        height: hp(7),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: wp(4),
        borderBottomWidth: 0.5,
    },
    leftContainer: {
        width: wp(10),
        alignItems: 'flex-start',
    },
    rightContainer: {
        width: wp(10),
        alignItems: 'flex-end',
    },
    backButton: {
        padding: 4,
    },
    title: {
        flex: 1,
        textAlign: 'center',
    },
});

import React, { memo, ReactNode } from 'react';
import {
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
    View,
    ViewStyle,
    TextStyle,
    StyleProp,
} from 'react-native';
import { hp, wp } from '@theme/spacing';
import { useUIStore } from '@store/UIStore';
import { darkTheme, lightTheme } from '@theme/colors';
import AppText, { Variant } from './AppText';

interface AppButtonProps {
    text?: string;
    textStyle?: StyleProp<TextStyle>;
    style?: StyleProp<ViewStyle>;
    onPress?: () => void;
    isLoading?: boolean;
    disabled?: boolean;
    bgColor?: string;
    startIcon?: ReactNode;
    endIcon?: ReactNode;
    secondary?: boolean;
}

const AppButton: React.FC<AppButtonProps> = ({
    text,
    textStyle,
    style,
    onPress,
    isLoading = false,
    disabled = false,
    bgColor,
    startIcon,
    endIcon,
    secondary = false,
}) => {
    const { theme } = useUIStore();
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

    const isSecondary = secondary;

    const buttonContent = isLoading ? (
        <ActivityIndicator
            size="small"
            color={isSecondary ? currentTheme.accentPrimary : '#FFFFFF'}
        />
    ) : (
        <View style={styles.iconRow}>
            {startIcon}
            {text && (
                <AppText
                    variant={Variant.button}
                    style={[
                        { color: isSecondary ? currentTheme.accentPrimary : '#FFFFFF' },
                        textStyle,
                    ]}
                >
                    {text}
                </AppText>
            )}
            {endIcon}
        </View>
    );

    return (
        <TouchableOpacity
            onPress={onPress}
            activeOpacity={0.8}
            style={[
                styles.container,
                {
                    backgroundColor: isSecondary
                        ? 'transparent'
                        : (bgColor || currentTheme.accentPrimary),
                    borderColor: currentTheme.accentPrimary,
                    borderWidth: isSecondary ? 1 : 0,
                    opacity: (disabled || isLoading) ? 0.6 : 1,
                },
                style,
            ]}
            disabled={disabled || isLoading}
        >
            {buttonContent}
        </TouchableOpacity>
    );
};

export default memo(AppButton);

const styles = StyleSheet.create({
    container: {
        height: hp(6),
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
    },
    iconRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: wp(2),
    },
});

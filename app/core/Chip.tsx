import React, { memo } from 'react';
import { TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import AppText, { Variant } from './AppText';
import { hp, wp } from '@theme/spacing';
import { useUIStore } from '@store/UIStore';
import { darkTheme, lightTheme } from '@theme/colors';

interface ChipProps {
    label: string;
    selected?: boolean;
    onPress?: () => void;
    disabled?: boolean;
    style?: ViewStyle;
    size?: 'small' | 'medium' | 'large';
}

const Chip: React.FC<ChipProps> = ({
    label,
    selected = false,
    onPress,
    disabled = false,
    style,
    size = 'medium',
}) => {
    const { theme } = useUIStore();
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

    const sizeStyles = {
        small: {
            paddingHorizontal: wp(2.5),
            paddingVertical: hp(0.6),
            minWidth: wp(16),
        },
        medium: {
            paddingHorizontal: wp(3.5),
            paddingVertical: hp(1),
            minWidth: wp(20),
        },
        large: {
            paddingHorizontal: wp(4.5),
            paddingVertical: hp(1.4),
            minWidth: wp(24),
        },
    };

    const textVariants = {
        small: Variant.caption,
        medium: Variant.bodySmall,
        large: Variant.bodyMedium,
    };

    return (
        <TouchableOpacity
            onPress={onPress}
            disabled={disabled}
            activeOpacity={0.7}
            style={[
                styles.container,
                sizeStyles[size],
                {
                    backgroundColor: selected
                        ? currentTheme.accentPrimary
                        : currentTheme.surface,
                    borderColor: selected
                        ? currentTheme.accentPrimary
                        : currentTheme.border,
                    opacity: disabled ? 0.5 : 1,
                },
                style,
            ]}
        >
            <AppText
                variant={textVariants[size]}
                color={selected ? '#FFFFFF' : currentTheme.textPrimary}
                style={styles.label}
            >
                {label}
            </AppText>
        </TouchableOpacity>
    );
};

export default memo(Chip);

const styles = StyleSheet.create({
    container: {
        borderRadius: 20,
        borderWidth: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    label: {
        textAlign: 'center',
    },
});

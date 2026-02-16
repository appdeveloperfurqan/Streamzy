import React, { memo, ReactNode } from 'react';
import { Text, StyleSheet, TextProps, StyleProp, TextStyle } from 'react-native';
import { useUIStore } from '@store/UIStore';
import { darkTheme, lightTheme } from '@theme/colors';
import { typography, TypographyVariant } from '@theme/typography';

interface AppTextProps extends TextProps {
    children: ReactNode;
    variant?: TypographyVariant;
    color?: string;
    style?: StyleProp<TextStyle>;
}

const AppText: React.FC<AppTextProps> = ({
    children,
    variant = 'bodyMedium',
    color,
    style,
    ...props
}) => {
    const { theme } = useUIStore();
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

    const getVariantStyle = () => {
        return typography[variant] || typography.bodyMedium;
    };

    return (
        <Text
            style={[
                getVariantStyle(),
                { color: color || currentTheme.textPrimary },
                style,
            ]}
            {...props}
        >
            {children}
        </Text>
    );
};

export default memo(AppText);

export const Variant = {
    h1: 'h1',
    h2: 'h2',
    h3: 'h3',
    bodyLarge: 'bodyLarge',
    bodyMedium: 'bodyMedium',
    bodySmall: 'bodySmall',
    caption: 'caption',
    button: 'button',
} as const;

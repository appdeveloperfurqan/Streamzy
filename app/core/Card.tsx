import React, { memo, ReactNode } from 'react';
import { View, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { hp, wp } from '@theme/spacing';
import { useUIStore } from '@store/UIStore';
import { darkTheme, lightTheme } from '@theme/colors';

interface CardProps {
    children: ReactNode;
    onPress?: () => void;
    style?: ViewStyle;
    elevated?: boolean;
    padding?: number;
}

const Card: React.FC<CardProps> = ({
    children,
    onPress,
    style,
    elevated = true,
    padding = wp(4),
}) => {
    const { theme } = useUIStore();
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

    const Container = onPress ? TouchableOpacity : View;

    return (
        <Container
            onPress={onPress}
            activeOpacity={onPress ? 0.7 : 1}
            style={[
                styles.container,
                {
                    backgroundColor: currentTheme.card,
                    borderColor: currentTheme.border,
                    padding,
                    shadowColor: theme === 'dark' ? '#000' : '#000',
                    shadowOpacity: elevated ? (theme === 'dark' ? 0.3 : 0.1) : 0,
                    elevation: elevated ? 3 : 0,
                },
                style,
            ]}
        >
            {children}
        </Container>
    );
};

export default memo(Card);

const styles = StyleSheet.create({
    container: {
        borderRadius: 12,
        borderWidth: 1,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowRadius: 4,
    },
});

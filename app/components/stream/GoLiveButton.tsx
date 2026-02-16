import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useUIStore } from '@store/UIStore';
import { darkTheme, lightTheme } from '@theme/colors';
import { hp, wp } from '@theme/spacing';
import { Ionicons } from '@expo/vector-icons';

interface GoLiveButtonProps {
    onPress: () => void;
}

const GoLiveButton: React.FC<GoLiveButtonProps> = ({ onPress }) => {
    const { theme } = useUIStore();
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={onPress}
            style={[
                styles.container,
                {
                    backgroundColor: currentTheme.accentPrimary,
                },
            ]}
        >
            <Ionicons name="add" size={hp(4)} color="#FFFFFF" />
        </TouchableOpacity>
    );
};

export default GoLiveButton;

const styles = StyleSheet.create({
    container: {
        width: hp(8),
        height: hp(8),
        borderRadius: hp(4),
        justifyContent: 'center',
        alignItems: 'center',
        top: -hp(3), // Elevation
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
    },
});

import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import ScreenWrapper from '@core/ScreenWrapper';
import AppText from '@core/AppText';
import AppHeader from '@core/AppHeader';
import { hp, wp } from '@theme/spacing';
import { useUIStore } from '@store/UIStore';
import { darkTheme, lightTheme } from '@theme/colors';
import { Ionicons } from '@expo/vector-icons';

const InboxScreen = () => {
    const { theme } = useUIStore();
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

    return (
        <ScreenWrapper>
            <AppHeader title="Inbox" />
            <View style={styles.container}>
                <Ionicons name="notifications-outline" size={64} color={currentTheme.textSecondary} />
                <AppText variant="h2" style={styles.title}>No Notifications</AppText>
                <AppText variant="bodyMedium" style={styles.subtitle}>
                    We'll notify you when you have new activity or messages from your friends.
                </AppText>
            </View>
        </ScreenWrapper>
    );
};

export default InboxScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: wp(10),
    },
    title: {
        marginTop: hp(2),
        textAlign: 'center',
    },
    subtitle: {
        marginTop: hp(1),
        textAlign: 'center',
    },
});

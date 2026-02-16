import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import ScreenWrapper from '@core/ScreenWrapper';
import AppText from '@core/AppText';
import AppHeader from '@core/AppHeader';
import { useUIStore } from '@store/UIStore';
import { useAuthStore } from '@store/AuthStore';
import { darkTheme, lightTheme } from '@theme/colors';
import { hp, wp } from '@theme/spacing';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function SettingsScreen() {
    const { theme, toggleTheme } = useUIStore();
    const { logout } = useAuthStore();
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;
    const router = useRouter();

    const handleLogout = () => {
        logout();
        router.replace('/(auth)/login');
    };

    const SettingItem = ({ icon, label, onPress, value, type = 'chevron' }: any) => (
        <TouchableOpacity
            style={[styles.item, { borderBottomColor: currentTheme.border }]}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <View style={styles.itemLeft}>
                <Ionicons name={icon} size={24} color={currentTheme.textPrimary} />
                <AppText variant="bodyMedium" style={styles.itemLabel}>{label}</AppText>
            </View>
            {type === 'chevron' && <Ionicons name="chevron-forward" size={20} color={currentTheme.textSecondary} />}
            {type === 'switch' && (
                <Switch
                    value={value}
                    onValueChange={onPress}
                    trackColor={{ false: '#767577', true: currentTheme.accentPrimary }}
                    thumbColor={value ? '#f4f3f4' : '#f4f3f4'}
                />
            )}
        </TouchableOpacity>
    );

    return (
        <ScreenWrapper>
            <AppHeader title="Settings" showBackButton />
            <ScrollView contentContainerStyle={styles.container}>
                <AppText variant="h2" style={styles.sectionTitle}>General</AppText>
                <View style={[styles.section, { backgroundColor: currentTheme.surface }]}>
                    <SettingItem
                        icon="moon-outline"
                        label="Dark Mode"
                        value={theme === 'dark'}
                        onPress={toggleTheme}
                        type="switch"
                    />
                    <SettingItem icon="notifications-outline" label="Notifications" onPress={() => { }} />
                    <SettingItem icon="language-outline" label="Language" onPress={() => { }} />
                </View>

                <AppText variant="h2" style={styles.sectionTitle}>Account</AppText>
                <View style={[styles.section, { backgroundColor: currentTheme.surface }]}>
                    <SettingItem icon="person-outline" label="Edit Profile" onPress={() => { }} />
                    <SettingItem icon="lock-closed-outline" label="Privacy Policy" onPress={() => { }} />
                    <SettingItem icon="document-text-outline" label="Terms of Service" onPress={() => { }} />
                </View>

                <TouchableOpacity
                    style={[styles.logoutButton, { backgroundColor: currentTheme.surface }]}
                    onPress={handleLogout}
                >
                    <Ionicons name="log-out-outline" size={24} color="#FF4D4D" />
                    <AppText variant="bodyMedium" style={[styles.itemLabel, { color: '#FF4D4D' }]}>Logout</AppText>
                </TouchableOpacity>

                <View style={styles.versionContainer}>
                    <AppText variant="caption" color={currentTheme.textSecondary}>Version 1.0.0 (Build 1)</AppText>
                </View>
            </ScrollView>
        </ScreenWrapper>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: wp(5),
    },
    sectionTitle: {
        marginBottom: hp(1.5),
        marginTop: hp(2),
    },
    section: {
        borderRadius: 12,
        overflow: 'hidden',
        marginBottom: hp(2),
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: wp(4),
        borderBottomWidth: 1,
    },
    itemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    itemLabel: {
        marginLeft: wp(3),
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: wp(4),
        borderRadius: 12,
        marginTop: hp(4),
        justifyContent: 'center',
    },
    versionContainer: {
        alignItems: 'center',
        marginTop: hp(4),
        marginBottom: hp(2),
    },
});

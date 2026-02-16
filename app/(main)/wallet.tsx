import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import ScreenWrapper from '@core/ScreenWrapper';
import AppText from '@core/AppText';
import AppHeader from '@core/AppHeader';
import { useWalletStore } from '@store/WalletStore';
import { useUIStore } from '@store/UIStore';
import { darkTheme, lightTheme } from '@theme/colors';
import { hp, wp } from '@theme/spacing';
import AppButton from '@core/AppButton';

export default function WalletScreen() {
    const { balance } = useWalletStore();
    const { theme } = useUIStore();
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

    return (
        <ScreenWrapper>
            <AppHeader title="Wallet" showBackButton />
            <ScrollView contentContainerStyle={styles.container}>
                <View style={[styles.balanceCard, { backgroundColor: currentTheme.surface, borderColor: currentTheme.border }]}>
                    <AppText variant="bodyMedium" color={currentTheme.textSecondary}>Current Balance</AppText>
                    <View style={styles.balanceRow}>
                        <AppText variant="h1" style={styles.balanceText}>{balance}</AppText>
                        <AppText variant="bodyMedium" color={currentTheme.accentPrimary} style={styles.currency}>Coins</AppText>
                    </View>
                </View>

                <View style={styles.actionContainer}>
                    <AppButton text="Recharge Coins" onPress={() => { }} />
                    <AppButton text="Withdraw" secondary onPress={() => { }} style={{ marginTop: hp(2) }} />
                </View>

                <View style={styles.infoContainer}>
                    <AppText variant="h2" style={styles.sectionTitle}>Coin conversion rate</AppText>
                    <View style={[styles.rateCard, { backgroundColor: currentTheme.surface }]}>
                        <AppText variant="bodyMedium">100 Coins = $1.00 USD</AppText>
                    </View>
                </View>
            </ScrollView>
        </ScreenWrapper>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: wp(5),
    },
    balanceCard: {
        padding: wp(6),
        borderRadius: 16,
        borderWidth: 1,
        alignItems: 'center',
        marginBottom: hp(4),
    },
    balanceRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        marginTop: hp(1.5),
    },
    balanceText: {
        fontSize: hp(6),
    },
    currency: {
        marginLeft: wp(2),
        fontWeight: 'bold',
    },
    actionContainer: {
        marginBottom: hp(4),
    },
    infoContainer: {
        marginTop: hp(2),
    },
    sectionTitle: {
        marginBottom: hp(2),
    },
    rateCard: {
        padding: wp(4),
        borderRadius: 12,
        alignItems: 'center',
    },
});

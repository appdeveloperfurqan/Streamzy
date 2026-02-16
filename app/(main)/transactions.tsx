import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import ScreenWrapper from '@core/ScreenWrapper';
import AppText from '@core/AppText';
import AppHeader from '@core/AppHeader';
import { useWalletStore } from '@store/WalletStore';
import { useUIStore } from '@store/UIStore';
import { darkTheme, lightTheme } from '@theme/colors';
import { hp, wp } from '@theme/spacing';
import { Ionicons } from '@expo/vector-icons';

export default function TransactionsScreen() {
    const { transactions } = useWalletStore();
    const { theme } = useUIStore();
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

    const renderTransactionItem = ({ item }: any) => (
        <View style={[styles.item, { borderBottomColor: currentTheme.border }]}>
            <View style={styles.itemLeft}>
                <View style={[styles.iconContainer, { backgroundColor: item.type === 'deposit' ? '#E6F4EA' : '#FCE8E6' }]}>
                    <Ionicons
                        name={item.type === 'deposit' ? 'arrow-down' : 'arrow-up'}
                        size={20}
                        color={item.type === 'deposit' ? '#1E8E3E' : '#D93025'}
                    />
                </View>
                <View style={styles.itemTextContent}>
                    <AppText variant="bodyMedium" style={{ fontWeight: 'bold' }}>{item.description}</AppText>
                    <AppText variant="caption" color={currentTheme.textSecondary}>{item.date}</AppText>
                </View>
            </View>
            <AppText
                variant="bodyMedium"
                style={{ fontWeight: 'bold', color: item.type === 'deposit' ? '#1E8E3E' : '#D93025' }}
            >
                {item.type === 'deposit' ? '+' : '-'}{item.amount}
            </AppText>
        </View>
    );

    return (
        <ScreenWrapper>
            <AppHeader title="Transactions" showBackButton />
            <FlatList
                data={transactions}
                keyExtractor={(item) => item.id}
                renderItem={renderTransactionItem}
                contentContainerStyle={styles.listContainer}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Ionicons name="receipt-outline" size={64} color={currentTheme.textSecondary} />
                        <AppText variant="bodyMedium" color={currentTheme.textSecondary} style={{ marginTop: hp(2) }}>
                            No transactions yet
                        </AppText>
                    </View>
                }
            />
        </ScreenWrapper>
    );
}

const styles = StyleSheet.create({
    listContainer: {
        paddingHorizontal: wp(5),
        paddingBottom: hp(2),
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: hp(2),
        borderBottomWidth: 1,
    },
    itemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    itemTextContent: {
        marginLeft: wp(3),
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: hp(20),
    },
});

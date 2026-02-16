import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import ScreenWrapper from '@core/ScreenWrapper';
import AppText from '@core/AppText';
import AppHeader from '@core/AppHeader';
import { useUIStore } from '@store/UIStore';
import { darkTheme, lightTheme } from '@theme/colors';
import { hp, wp } from '@theme/spacing';
import { Ionicons } from '@expo/vector-icons';

export default function GiftsScreen() {
    const { theme } = useUIStore();
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

    // Mock data for gifts
    const gifts = [
        { id: '1', name: 'Rose', price: 10, sender: 'Alice', date: '2023-10-25' },
        { id: '2', name: 'Diamond', price: 500, sender: 'Bob', date: '2023-10-24' },
        { id: '3', name: 'Rocket', price: 1000, sender: 'Charlie', date: '2023-10-23' },
    ];

    const renderGiftItem = ({ item }: any) => (
        <View style={[styles.item, { borderBottomColor: currentTheme.border }]}>
            <View style={styles.itemLeft}>
                <View style={[styles.iconContainer, { backgroundColor: currentTheme.surface }]}>
                    <Ionicons name="gift-outline" size={24} color={currentTheme.accentPrimary} />
                </View>
                <View style={styles.itemTextContent}>
                    <AppText variant="bodyMedium" style={{ fontWeight: 'bold' }}>{item.name}</AppText>
                    <AppText variant="caption" color={currentTheme.textSecondary}>From: {item.sender} • {item.date}</AppText>
                </View>
            </View>
            <AppText variant="bodyMedium" color={currentTheme.accentPrimary} style={{ fontWeight: 'bold' }}>
                {item.price} Coins
            </AppText>
        </View>
    );

    return (
        <ScreenWrapper>
            <AppHeader title="Gifts" showBackButton />
            <FlatList
                data={gifts}
                keyExtractor={(item) => item.id}
                renderItem={renderGiftItem}
                contentContainerStyle={styles.listContainer}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Ionicons name="gift-outline" size={64} color={currentTheme.textSecondary} />
                        <AppText variant="bodyMedium" color={currentTheme.textSecondary} style={{ marginTop: hp(2) }}>
                            No gifts received yet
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
        width: 48,
        height: 48,
        borderRadius: 24,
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

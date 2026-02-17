import React, { useState, useRef, useCallback } from 'react';
import {
    View,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { hp, wp } from '@theme/spacing';
import { useUIStore } from '@store/UIStore';
import { darkTheme, lightTheme } from '@theme/colors';
import {
    ScreenWrapper,
    AppText,
    AppButton,
    Card,
    EmptyList,
    AppHeader,
} from '@core';
import { Variant } from '@core/AppText';
import AddEditAvailabilitySheet, {
    AddEditAvailabilitySheetRef,
} from '@components/AddEditAvailabilitySheet';
import {
    AvailabilityRule,
    AvailabilityRuleFormData,
    ExcludedDate,
    SlotDuration,
} from 'app/types/availability.types';
import {
    formatDateRange,
    formatWeekdays,
    formatTimeBlock,
    formatDate,
} from 'app/utils/availabilityHelpers';
import { Ionicons } from '@expo/vector-icons';
import { showToast } from '@core/MyToast';

const DoctorAvailabilityScreen = () => {
    const router = useRouter();
    const { theme } = useUIStore();
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;
    const addEditSheetRef = useRef<AddEditAvailabilitySheetRef>(null);

    // State management
    const [availabilityRules, setAvailabilityRules] = useState<AvailabilityRule[]>([]);
    const [excludedDates, setExcludedDates] = useState<ExcludedDate[]>([]);
    const [editingRule, setEditingRule] = useState<AvailabilityRule | undefined>();

    // Handle adding new availability rule
    const handleAddAvailability = useCallback(() => {
        setEditingRule(undefined);
        addEditSheetRef.current?.open();
    }, []);

    // Handle editing existing rule
    const handleEditRule = useCallback((rule: AvailabilityRule) => {
        setEditingRule(rule);
        addEditSheetRef.current?.open();
    }, []);

    // Handle deleting a rule
    const handleDeleteRule = useCallback((ruleId: string) => {
        Alert.alert(
            'Delete Availability Rule',
            'Are you sure you want to delete this availability rule?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: () => {
                        setAvailabilityRules((prev) =>
                            prev.filter((rule) => rule.id !== ruleId)
                        );
                        showToast({
                            message: 'Availability rule deleted',
                            type: 'success',
                        });
                    },
                },
            ]
        );
    }, []);

    // Handle saving availability rule
    const handleSaveRule = useCallback(
        (data: AvailabilityRuleFormData) => {
            if (editingRule) {
                // Update existing rule
                setAvailabilityRules((prev) =>
                    prev.map((rule) =>
                        rule.id === editingRule.id
                            ? {
                                ...rule,
                                ...data,
                                startDate: data.startDate!,
                                endDate: data.endDate!,
                                updatedAt: new Date(),
                            }
                            : rule
                    )
                );
                showToast({
                    message: 'Availability rule updated',
                    type: 'success',
                });
            } else {
                // Add new rule
                const newRule: AvailabilityRule = {
                    id: `rule-${Date.now()}`,
                    startDate: data.startDate!,
                    endDate: data.endDate!,
                    weekdays: data.weekdays,
                    timeBlocks: data.timeBlocks,
                    slotDuration: data.slotDuration,
                    createdAt: new Date(),
                };
                setAvailabilityRules((prev) => [...prev, newRule]);
                showToast({
                    message: 'Availability rule added',
                    type: 'success',
                });
            }
        },
        [editingRule]
    );

    // Handle adding excluded date
    const handleAddExcludedDate = useCallback(() => {
        // For now, just add today as an example
        // In a real app, you'd open a date picker modal
        const newExcludedDate: ExcludedDate = {
            id: `excluded-${Date.now()}`,
            date: new Date(),
            reason: 'Holiday',
        };
        setExcludedDates((prev) => [...prev, newExcludedDate]);
        showToast({
            message: 'Excluded date added',
            type: 'success',
        });
    }, []);

    // Handle removing excluded date
    const handleRemoveExcludedDate = useCallback((dateId: string) => {
        setExcludedDates((prev) => prev.filter((date) => date.id !== dateId));
        showToast({
            message: 'Excluded date removed',
            type: 'success',
        });
    }, []);

    // Handle saving all changes
    const handleSaveAll = useCallback(() => {
        // Here you would save to backend/database
        showToast({
            message: 'Availability settings saved successfully',
            type: 'success',
        });
        // Optionally navigate back
        // router.back();
    }, []);

    // Render availability rule card
    const renderAvailabilityRule = useCallback(
        ({ item }: { item: AvailabilityRule }) => (
            <Card style={styles.ruleCard}>
                <View style={styles.ruleHeader}>
                    <AppText
                        variant={Variant.bodyLarge}
                        color={currentTheme.textPrimary}
                        style={styles.ruleTitle}
                    >
                        {formatDateRange(item.startDate, item.endDate)}
                    </AppText>
                    <View style={styles.ruleActions}>
                        <TouchableOpacity
                            onPress={() => handleEditRule(item)}
                            style={styles.actionButton}
                        >
                            <Ionicons
                                name="pencil"
                                size={20}
                                color={currentTheme.accentPrimary}
                            />
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => handleDeleteRule(item.id)}
                            style={styles.actionButton}
                        >
                            <Ionicons name="trash-outline" size={20} color="#EF4444" />
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.ruleDetail}>
                    <Ionicons
                        name="calendar-outline"
                        size={16}
                        color={currentTheme.textSecondary}
                    />
                    <AppText
                        variant={Variant.bodySmall}
                        color={currentTheme.textSecondary}
                    >
                        {formatWeekdays(item.weekdays)}
                    </AppText>
                </View>

                <View style={styles.ruleDetail}>
                    <Ionicons
                        name="time-outline"
                        size={16}
                        color={currentTheme.textSecondary}
                    />
                    <View style={styles.timeBlocksContainer}>
                        {item.timeBlocks.map((block, index) => (
                            <AppText
                                key={block.id}
                                variant={Variant.bodySmall}
                                color={currentTheme.textSecondary}
                            >
                                {formatTimeBlock(block)}
                                {index < item.timeBlocks.length - 1 ? ', ' : ''}
                            </AppText>
                        ))}
                    </View>
                </View>

                <View style={styles.ruleDetail}>
                    <Ionicons
                        name="hourglass-outline"
                        size={16}
                        color={currentTheme.textSecondary}
                    />
                    <AppText
                        variant={Variant.bodySmall}
                        color={currentTheme.textSecondary}
                    >
                        {item.slotDuration} min slots
                    </AppText>
                </View>
            </Card>
        ),
        [currentTheme, handleEditRule, handleDeleteRule]
    );

    // Render excluded date item
    const renderExcludedDate = useCallback(
        ({ item }: { item: ExcludedDate }) => (
            <View style={styles.excludedDateItem}>
                <View style={styles.excludedDateInfo}>
                    <AppText
                        variant={Variant.bodyMedium}
                        color={currentTheme.textPrimary}
                    >
                        {formatDate(item.date)}
                    </AppText>
                    {item.reason && (
                        <AppText
                            variant={Variant.bodySmall}
                            color={currentTheme.textSecondary}
                        >
                            {item.reason}
                        </AppText>
                    )}
                </View>
                <TouchableOpacity
                    onPress={() => handleRemoveExcludedDate(item.id)}
                    style={styles.removeExcludedButton}
                >
                    <Ionicons name="close-circle" size={24} color="#EF4444" />
                </TouchableOpacity>
            </View>
        ),
        [currentTheme, handleRemoveExcludedDate]
    );

    return (
        <ScreenWrapper>
            <AppHeader
                title="Doctor Availability"
                showBackButton
                onBackPress={() => router.back()}
                rightComponent={
                    <TouchableOpacity onPress={handleSaveAll}>
                        <AppText
                            variant={Variant.button}
                            color={currentTheme.accentPrimary}
                        >
                            Save
                        </AppText>
                    </TouchableOpacity>
                }
            />

            <View style={styles.container}>
                {/* Availability Rules Section */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <AppText
                            variant={Variant.h3}
                            color={currentTheme.textPrimary}
                        >
                            Availability Rules
                        </AppText>
                    </View>

                    <FlatList
                        data={availabilityRules}
                        renderItem={renderAvailabilityRule}
                        keyExtractor={(item) => item.id}
                        ListEmptyComponent={
                            <EmptyList
                                title="No availability rules"
                                message="Add your first availability rule to get started"
                            />
                        }
                        contentContainerStyle={styles.listContent}
                        showsVerticalScrollIndicator={false}
                    />

                    <AppButton
                        text="Add Availability Rule"
                        onPress={handleAddAvailability}
                        startIcon={
                            <Ionicons name="add-circle-outline" size={20} color="#FFFFFF" />
                        }
                        style={styles.addButton}
                    />
                </View>

                {/* Divider */}
                <View style={[styles.divider, { backgroundColor: currentTheme.border }]} />

                {/* Excluded Dates Section */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <AppText
                            variant={Variant.h3}
                            color={currentTheme.textPrimary}
                        >
                            Excluded Dates
                        </AppText>
                        <TouchableOpacity onPress={handleAddExcludedDate}>
                            <Ionicons
                                name="add-circle"
                                size={28}
                                color={currentTheme.accentPrimary}
                            />
                        </TouchableOpacity>
                    </View>

                    {excludedDates.length === 0 ? (
                        <AppText
                            variant={Variant.bodySmall}
                            color={currentTheme.textSecondary}
                            style={styles.emptyText}
                        >
                            No excluded dates
                        </AppText>
                    ) : (
                        <FlatList
                            data={excludedDates}
                            renderItem={renderExcludedDate}
                            keyExtractor={(item) => item.id}
                            contentContainerStyle={styles.excludedDatesContent}
                            showsVerticalScrollIndicator={false}
                        />
                    )}
                </View>
            </View>

            {/* Add/Edit Availability Sheet */}
            <AddEditAvailabilitySheet
                ref={addEditSheetRef}
                onSave={handleSaveRule}
                existingRule={editingRule}
            />
        </ScreenWrapper>
    );
};

export default DoctorAvailabilityScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: wp(4),
    },
    section: {
        flex: 1,
        marginTop: hp(2),
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: hp(2),
    },
    listContent: {
        flexGrow: 1,
    },
    ruleCard: {
        marginBottom: hp(2),
    },
    ruleHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: hp(1),
    },
    ruleTitle: {
        flex: 1,
        fontWeight: '600',
    },
    ruleActions: {
        flexDirection: 'row',
        gap: wp(2),
    },
    actionButton: {
        padding: wp(1),
    },
    ruleDetail: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: wp(2),
        marginTop: hp(0.8),
    },
    timeBlocksContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        flex: 1,
    },
    addButton: {
        marginTop: hp(2),
    },
    divider: {
        height: 1,
        marginVertical: hp(2),
    },
    excludedDateItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: hp(1.5),
        borderBottomWidth: 1,
        borderBottomColor: '#E4E4E7',
    },
    excludedDateInfo: {
        flex: 1,
    },
    removeExcludedButton: {
        padding: wp(1),
    },
    excludedDatesContent: {
        paddingBottom: hp(2),
    },
    emptyText: {
        textAlign: 'center',
        marginTop: hp(2),
    },
});

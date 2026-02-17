import React, { useState, useRef, useCallback, useMemo } from 'react';
import {
    View,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    Alert,
    ScrollView,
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
    Chip,
} from '@core';
import DropDownField from '@core/DropDownField';
import { Variant } from '@core/AppText';
import {
    AvailabilityRule,
    AvailabilityRuleFormData,
    ExcludedDate,
    SlotDuration,
    TimeBlock,
    Weekday,
    DropdownOption,
} from 'app/types/availability.types';
import {
    formatDateRange,
    formatWeekdays,
    formatTimeBlock,
    formatDate,
    formatTime,
    createTimeBlock,
    getAllWeekdays,
    getWeekdayAbbreviation,
} from 'app/utils/availabilityHelpers';
import { Ionicons } from '@expo/vector-icons';
import { showToast } from '@core/MyToast';
import CalendarModal, { CalendarModalRef } from '@components/CalendarModal';
import TimePickerModal, { TimePickerModalRef } from '@components/TimePickerModal';
import { Formik } from 'formik';
import { availabilityRuleFormSchema } from 'app/utils/availability.validation';

const slotDurationOptions: DropdownOption[] = [
    { id: SlotDuration.FIFTEEN, name: '15 minutes' },
    { id: SlotDuration.THIRTY, name: '30 minutes' },
    { id: SlotDuration.FORTY_FIVE, name: '45 minutes' },
    { id: SlotDuration.SIXTY, name: '60 minutes' },
];

const DoctorAvailabilityScreen = () => {
    const router = useRouter();
    const { theme } = useUIStore();
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

    // Refs
    const calendarModalRef = useRef<CalendarModalRef>(null);
    const timePickerModalRef = useRef<TimePickerModalRef>(null);
    const excludedDateCalendarRef = useRef<CalendarModalRef>(null);

    // State
    const [availabilityRules, setAvailabilityRules] = useState<AvailabilityRule[]>([]);
    const [excludedDates, setExcludedDates] = useState<ExcludedDate[]>([]);
    const [isEditing, setIsEditing] = useState(false);
    const [editingRule, setEditingRule] = useState<AvailabilityRule | undefined>();

    // State for time picker tracking
    const [activeTimeField, setActiveTimeField] = useState<{
        index: number;
        field: 'startTime' | 'endTime';
    } | null>(null);

    // Initial values for form
    const initialValues: AvailabilityRuleFormData = useMemo(() => editingRule
        ? {
            startDate: editingRule.startDate,
            endDate: editingRule.endDate,
            weekdays: editingRule.weekdays,
            timeBlocks: editingRule.timeBlocks,
            slotDuration: editingRule.slotDuration,
        }
        : {
            startDate: null,
            endDate: null,
            weekdays: [],
            timeBlocks: [createTimeBlock()],
            slotDuration: SlotDuration.THIRTY,
        }, [editingRule]);

    // --- Actions ---

    const handleAddRule = () => {
        setEditingRule(undefined);
        setIsEditing(true);
    };

    const handleEditRule = (rule: AvailabilityRule) => {
        setEditingRule(rule);
        setIsEditing(true);
    };

    const handleCancelEdit = () => {
        setIsEditing(false);
        setEditingRule(undefined);
    };

    const handleDeleteRule = (ruleId: string) => {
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
                        showToast({ message: 'Availability rule deleted', type: 'success' });
                    },
                },
            ]
        );
    };

    const handleSaveRule = (values: AvailabilityRuleFormData) => {
        if (editingRule) {
            // Update
            setAvailabilityRules((prev) =>
                prev.map((rule) =>
                    rule.id === editingRule.id
                        ? {
                            ...rule,
                            ...values,
                            startDate: values.startDate!,
                            endDate: values.endDate!,
                            updatedAt: new Date(),
                        }
                        : rule
                )
            );
            showToast({ message: 'Rule updated', type: 'success' });
        } else {
            // Create
            const newRule: AvailabilityRule = {
                id: `rule-${Date.now()}`,
                startDate: values.startDate!,
                endDate: values.endDate!,
                weekdays: values.weekdays,
                timeBlocks: values.timeBlocks,
                slotDuration: values.slotDuration,
                createdAt: new Date(),
            };
            setAvailabilityRules((prev) => [...prev, newRule]);
            showToast({ message: 'Rule added', type: 'success' });
        }
        setIsEditing(false);
    };

    // --- Excluded Dates ---

    const handleAddExcludedDate = (dates: { start: Date; end?: Date }) => {
        // We only use start date for single selection
        const date = dates.start;

        // Validation: Check if date exists
        if (excludedDates.some(d => d.date.toDateString() === date.toDateString())) {
            showToast({ message: 'Date already excluded', type: 'warning' });
            return;
        }

        const newExcludedDate: ExcludedDate = {
            id: `excluded-${Date.now()}`,
            date: date,
            reason: 'Manual exclusion',
        };
        setExcludedDates((prev) => [...prev, newExcludedDate]);
        showToast({ message: 'Excluded date added', type: 'success' });
    };

    const handleRemoveExcludedDate = (id: string) => {
        setExcludedDates((prev) => prev.filter((d) => d.id !== id));
        showToast({ message: 'Excluded date removed', type: 'success' });
    };

    // --- Renderers ---

    const renderRuleItem = ({ item }: { item: AvailabilityRule }) => (
        <Card style={styles.ruleCard}>
            <View style={styles.ruleHeader}>
                <AppText variant={Variant.bodyLarge} style={styles.ruleTitle}>
                    {formatDateRange(item.startDate, item.endDate)}
                </AppText>
                <View style={styles.ruleActions}>
                    <TouchableOpacity onPress={() => handleEditRule(item)} style={styles.actionIcon}>
                        <Ionicons name="pencil" size={20} color={currentTheme.accentPrimary} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => handleDeleteRule(item.id)} style={styles.actionIcon}>
                        <Ionicons name="trash-outline" size={20} color="#EF4444" />
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.ruleInfoRow}>
                <Ionicons name="calendar-outline" size={16} color={currentTheme.textSecondary} />
                <AppText variant={Variant.bodySmall} color={currentTheme.textSecondary}>
                    {formatWeekdays(item.weekdays)}
                </AppText>
            </View>

            <View style={styles.ruleInfoRow}>
                <Ionicons name="time-outline" size={16} color={currentTheme.textSecondary} />
                <View style={styles.timeBlocksWrapper}>
                    {item.timeBlocks.map((block, idx) => (
                        <AppText key={idx} variant={Variant.bodySmall} color={currentTheme.textSecondary}>
                            {formatTimeBlock(block)}{idx < item.timeBlocks.length - 1 ? ', ' : ''}
                        </AppText>
                    ))}
                </View>
            </View>

            <View style={styles.ruleInfoRow}>
                <Ionicons name="hourglass-outline" size={16} color={currentTheme.textSecondary} />
                <AppText variant={Variant.bodySmall} color={currentTheme.textSecondary}>
                    {item.slotDuration} min slots
                </AppText>
            </View>
        </Card>
    );

    const renderExcludedDateItem = ({ item }: { item: ExcludedDate }) => (
        <View style={[styles.excludedItem, { borderColor: currentTheme.border }]}>
            <AppText variant={Variant.bodyMedium}>{formatDate(item.date)}</AppText>
            <TouchableOpacity onPress={() => handleRemoveExcludedDate(item.id)}>
                <Ionicons name="close-circle" size={20} color="#EF4444" />
            </TouchableOpacity>
        </View>
    );

    return (
        <ScreenWrapper>
            <AppHeader
                title="Doctor Availability"
                showBackButton={!isEditing}
                onBackPress={() => router.back()}
            />

            {/* List View */}
            {!isEditing && (
                <View style={styles.container}>
                    <ScrollView showsVerticalScrollIndicator={false}>
                        <View style={styles.headerRow}>
                            <AppText variant={Variant.h3} style={styles.sectionTitle}>Availability Rules</AppText>
                        </View>

                        {availabilityRules.length === 0 ? (
                            <EmptyList title="No Rules" message="Add availability rules to get started" />
                        ) : (
                            availabilityRules.map(rule => (
                                <View key={rule.id}>{renderRuleItem({ item: rule })}</View>
                            ))
                        )}

                        <AppButton
                            text="Add Availability Rule"
                            onPress={handleAddRule}
                            startIcon={<Ionicons name="add" size={20} color="#FFF" />}
                            style={styles.mainAddButton}
                        />

                        <View style={[styles.divider, { backgroundColor: currentTheme.border }]} />

                        <View style={styles.headerRow}>
                            <AppText variant={Variant.h3} style={styles.sectionTitle}>Excluded Dates</AppText>
                            <TouchableOpacity onPress={() => excludedDateCalendarRef.current?.open()}>
                                <Ionicons name="add-circle" size={28} color={currentTheme.accentPrimary} />
                            </TouchableOpacity>
                        </View>

                        {excludedDates.length === 0 ? (
                            <AppText variant={Variant.bodySmall} color={currentTheme.textSecondary} style={styles.emptyText}>
                                No excluded dates added
                            </AppText>
                        ) : (
                            <View style={styles.excludedList}>
                                {excludedDates.map(date => (
                                    <View key={date.id}>{renderExcludedDateItem({ item: date })}</View>
                                ))}
                            </View>
                        )}
                        <View style={{ height: hp(5) }} />
                    </ScrollView>
                </View>
            )}

            {/* Edit/Add Form View */}
            {isEditing && (
                <Formik
                    initialValues={initialValues}
                    validationSchema={availabilityRuleFormSchema}
                    onSubmit={handleSaveRule}
                >
                    {({ values, errors, touched, setFieldValue, handleSubmit, isValid }) => (
                        <View style={styles.container}>
                            <ScrollView showsVerticalScrollIndicator={false}>
                                <AppText variant={Variant.h2} style={styles.formTitle}>
                                    {editingRule ? 'Edit Rule' : 'New Rule'}
                                </AppText>

                                {/* Date Range */}
                                <Card style={styles.formSection}>
                                    <AppText variant={Variant.h3} style={styles.formLabel}>Date Range</AppText>
                                    <TouchableOpacity
                                        style={[styles.dateSelector, { borderColor: currentTheme.border, backgroundColor: currentTheme.surface }]}
                                        onPress={() => calendarModalRef.current?.open()}
                                    >
                                        <Ionicons name="calendar" size={20} color={currentTheme.accentPrimary} />
                                        <AppText variant={Variant.bodyMedium} style={{ flex: 1 }}>
                                            {values.startDate && values.endDate
                                                ? `${formatDate(values.startDate)} - ${formatDate(values.endDate)}`
                                                : 'Select Date Range'}
                                        </AppText>
                                    </TouchableOpacity>
                                    {(touched.startDate || touched.endDate) && (errors.startDate || errors.endDate) && (
                                        <AppText variant={Variant.caption} color="red" style={styles.errorText}>
                                            {(errors.startDate || errors.endDate) as string}
                                        </AppText>
                                    )}
                                </Card>

                                {/* Weekdays */}
                                <Card style={styles.formSection}>
                                    <AppText variant={Variant.h3} style={styles.formLabel}>Days</AppText>
                                    <View style={styles.chipsContainer}>
                                        {getAllWeekdays().map(day => (
                                            <Chip
                                                key={day}
                                                label={getWeekdayAbbreviation(day)}
                                                selected={values.weekdays.includes(day)}
                                                onPress={() => {
                                                    const newDays = values.weekdays.includes(day)
                                                        ? values.weekdays.filter(d => d !== day)
                                                        : [...values.weekdays, day];
                                                    setFieldValue('weekdays', newDays);
                                                }}
                                                size="medium"
                                                style={{ marginBottom: hp(1) }}
                                            />
                                        ))}
                                    </View>
                                    {touched.weekdays && errors.weekdays && (
                                        <AppText variant={Variant.caption} color="red">{errors.weekdays as string}</AppText>
                                    )}
                                </Card>

                                {/* Time Blocks */}
                                <Card style={styles.formSection}>
                                    <View style={styles.headerRow}>
                                        <AppText variant={Variant.h3} style={styles.formLabel}>Time Blocks</AppText>
                                        <TouchableOpacity onPress={() => setFieldValue('timeBlocks', [...values.timeBlocks, createTimeBlock()])}>
                                            <AppText variant={Variant.button} color={currentTheme.accentPrimary}>+ Add Block</AppText>
                                        </TouchableOpacity>
                                    </View>

                                    {values.timeBlocks.map((block, index) => (
                                        <View key={block.id} style={[styles.timeBlockItem, { borderColor: currentTheme.border }]}>
                                            <View style={styles.timeInputsRow}>
                                                <TouchableOpacity
                                                    style={[styles.timeInput, { backgroundColor: currentTheme.surface }]}
                                                    onPress={() => {
                                                        setActiveTimeField({ index, field: 'startTime' });
                                                        timePickerModalRef.current?.open();
                                                    }}
                                                >
                                                    <AppText variant={Variant.caption} color={currentTheme.textSecondary}>Start</AppText>
                                                    <AppText variant={Variant.bodyMedium}>{formatTime(block.startTime)}</AppText>
                                                </TouchableOpacity>

                                                <Ionicons name="arrow-forward" size={16} color={currentTheme.textSecondary} />

                                                <TouchableOpacity
                                                    style={[styles.timeInput, { backgroundColor: currentTheme.surface }]}
                                                    onPress={() => {
                                                        setActiveTimeField({ index, field: 'endTime' });
                                                        timePickerModalRef.current?.open();
                                                    }}
                                                >
                                                    <AppText variant={Variant.caption} color={currentTheme.textSecondary}>End</AppText>
                                                    <AppText variant={Variant.bodyMedium}>{formatTime(block.endTime)}</AppText>
                                                </TouchableOpacity>
                                            </View>

                                            {values.timeBlocks.length > 1 && (
                                                <TouchableOpacity onPress={() => {
                                                    const newBlocks = values.timeBlocks.filter((_, i) => i !== index);
                                                    setFieldValue('timeBlocks', newBlocks);
                                                }} style={styles.removeBlockBtn}>
                                                    <Ionicons name="close" size={16} color="#FFF" />
                                                </TouchableOpacity>
                                            )}
                                        </View>
                                    ))}
                                    {touched.timeBlocks && typeof errors.timeBlocks === 'string' && (
                                        <AppText variant={Variant.caption} color="red">{errors.timeBlocks}</AppText>
                                    )}
                                </Card>

                                {/* Slot Duration */}
                                <Card style={styles.formSection}>
                                    <DropDownField
                                        label="Duration per slot"
                                        value={slotDurationOptions.find(opt => opt.id === values.slotDuration)}
                                        onChange={(item: any) => setFieldValue('slotDuration', item.id)}
                                        data={slotDurationOptions}
                                        multiple={false}
                                    />
                                </Card>

                                <View style={styles.formActions}>
                                    <AppButton
                                        text="Cancel"
                                        onPress={handleCancelEdit}
                                        variant="outline"
                                        style={{ flex: 1 }}
                                    />
                                    <AppButton
                                        text="Save Rule"
                                        onPress={() => handleSubmit()}
                                        disabled={!isValid}
                                        style={{ flex: 1 }}
                                    />
                                </View>
                                <View style={{ height: hp(5) }} />
                            </ScrollView>

                            {/* Modals placed inside Formik context to access setFieldValue */}
                            <CalendarModal
                                ref={calendarModalRef}
                                mode="range"
                                title="Select Availability Range"
                                selectedStart={values.startDate || undefined}
                                selectedEnd={values.endDate || undefined}
                                onConfirm={(dates) => {
                                    setFieldValue('startDate', dates.start);
                                    setFieldValue('endDate', dates.end);
                                }}
                            />

                            <TimePickerModal
                                ref={timePickerModalRef}
                                title={activeTimeField?.field === 'startTime' ? 'Select Start Time' : 'Select End Time'}
                                selectedTime={activeTimeField ? values.timeBlocks[activeTimeField.index][activeTimeField.field] : new Date()}
                                onConfirm={(time) => {
                                    if (activeTimeField) {
                                        const newBlocks = [...values.timeBlocks];
                                        newBlocks[activeTimeField.index] = {
                                            ...newBlocks[activeTimeField.index],
                                            [activeTimeField.field]: time
                                        };
                                        setFieldValue('timeBlocks', newBlocks);
                                    }
                                }}
                            />
                        </View>
                    )}
                </Formik>
            )}

            {/* Excluded Date Calendar (Global) */}
            <CalendarModal
                ref={excludedDateCalendarRef}
                mode="single"
                title="Select Excluded Date"
                onConfirm={handleAddExcludedDate}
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
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: hp(1.5),
        marginTop: hp(2),
    },
    sectionTitle: {
        fontWeight: '600',
    },
    ruleCard: {
        marginBottom: hp(2),
        padding: wp(4),
    },
    ruleHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: hp(1),
    },
    ruleTitle: {
        fontWeight: '600',
        flex: 1,
    },
    ruleActions: {
        flexDirection: 'row',
        gap: wp(2),
    },
    actionIcon: {
        padding: 4,
    },
    ruleInfoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: wp(2),
        marginTop: hp(0.5),
    },
    timeBlocksWrapper: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        flex: 1,
    },
    mainAddButton: {
        marginVertical: hp(2),
    },
    divider: {
        height: 1,
        marginVertical: hp(1),
    },
    emptyText: {
        textAlign: 'center',
        marginVertical: hp(2),
        fontStyle: 'italic',
    },
    excludedList: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: wp(2),
    },
    excludedItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: hp(0.8),
        paddingHorizontal: wp(3),
        borderRadius: 20,
        backgroundColor: 'transparent',
        borderWidth: 1,
        gap: wp(2),
    },
    // Form Styles
    formTitle: {
        marginVertical: hp(2),
        fontWeight: '700',
    },
    formSection: {
        marginBottom: hp(2),
        padding: wp(4),
    },
    formLabel: {
        marginBottom: hp(1.5),
        fontSize: hp(2),
        fontWeight: '600',
    },
    dateSelector: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: wp(3),
        borderRadius: 8,
        borderWidth: 1,
        gap: wp(3),
    },
    errorText: {
        marginTop: hp(0.5),
        marginLeft: wp(1),
    },
    chipsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: wp(2),
    },
    timeBlockItem: {
        marginBottom: hp(1.5),
        paddingBottom: hp(1.5),
        borderBottomWidth: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    timeInputsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: wp(3),
        flex: 1,
    },
    timeInput: {
        flex: 1,
        padding: wp(2),
        borderRadius: 8,
        alignItems: 'center',
    },
    removeBlockBtn: {
        backgroundColor: '#EF4444',
        padding: 4,
        borderRadius: 12,
        marginLeft: wp(2),
    },
    formActions: {
        flexDirection: 'row',
        gap: wp(3),
        marginBottom: hp(4),
    },
});


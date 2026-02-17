import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Formik, FormikProps } from 'formik';
import RBSheet from 'react-native-raw-bottom-sheet';
import { hp, wp } from '@theme/spacing';
import { useUIStore } from '@store/UIStore';
import { darkTheme, lightTheme } from '@theme/colors';
import {
    AppText,
    AppButton,
    DatePickerField,
    TimePickerField,
    Chip,
} from '@core';
import { Variant } from '@core/AppText';
import DropDownField from '@core/DropDownField';
import {
    AvailabilityRule,
    AvailabilityRuleFormData,
    SlotDuration,
    TimeBlock,
    Weekday,
    DropdownOption,
} from 'app/types/availability.types';
import { availabilityRuleFormSchema } from 'app/utils/availability.validation';
import {
    createTimeBlock,
    getAllWeekdays,
    getWeekdayAbbreviation,
    formatTimeBlock,
} from 'app/utils/availabilityHelpers';
import { Ionicons } from '@expo/vector-icons';

interface AddEditAvailabilitySheetProps {
    onSave: (data: AvailabilityRuleFormData) => void;
    existingRule?: AvailabilityRule;
}

export interface AddEditAvailabilitySheetRef {
    open: () => void;
    close: () => void;
}

const slotDurationOptions: DropdownOption[] = [
    { id: SlotDuration.FIFTEEN, name: '15 minutes' },
    { id: SlotDuration.THIRTY, name: '30 minutes' },
    { id: SlotDuration.FORTY_FIVE, name: '45 minutes' },
    { id: SlotDuration.SIXTY, name: '60 minutes' },
];

const AddEditAvailabilitySheet = forwardRef<
    AddEditAvailabilitySheetRef,
    AddEditAvailabilitySheetProps
>(({ onSave, existingRule }, ref) => {
    const { theme } = useUIStore();
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;
    const sheetRef = useRef<any>(null);
    const formikRef = useRef<FormikProps<AvailabilityRuleFormData>>(null);

    useImperativeHandle(ref, () => ({
        open: () => sheetRef.current?.open(),
        close: () => sheetRef.current?.close(),
    }));

    const initialValues: AvailabilityRuleFormData = existingRule
        ? {
            startDate: existingRule.startDate,
            endDate: existingRule.endDate,
            weekdays: existingRule.weekdays,
            timeBlocks: existingRule.timeBlocks,
            slotDuration: existingRule.slotDuration,
        }
        : {
            startDate: null,
            endDate: null,
            weekdays: [],
            timeBlocks: [createTimeBlock()],
            slotDuration: SlotDuration.THIRTY,
        };

    const handleSubmit = (values: AvailabilityRuleFormData) => {
        onSave(values);
        sheetRef.current?.close();
    };

    const toggleWeekday = (
        weekday: Weekday,
        currentWeekdays: Weekday[],
        setFieldValue: any
    ) => {
        const newWeekdays = currentWeekdays.includes(weekday)
            ? currentWeekdays.filter((d) => d !== weekday)
            : [...currentWeekdays, weekday];
        setFieldValue('weekdays', newWeekdays);
    };

    const addTimeBlock = (
        currentBlocks: TimeBlock[],
        setFieldValue: any
    ) => {
        setFieldValue('timeBlocks', [...currentBlocks, createTimeBlock()]);
    };

    const removeTimeBlock = (
        index: number,
        currentBlocks: TimeBlock[],
        setFieldValue: any
    ) => {
        if (currentBlocks.length > 1) {
            const newBlocks = currentBlocks.filter((_, i) => i !== index);
            setFieldValue('timeBlocks', newBlocks);
        }
    };

    const updateTimeBlock = (
        index: number,
        field: 'startTime' | 'endTime',
        value: Date,
        currentBlocks: TimeBlock[],
        setFieldValue: any
    ) => {
        const newBlocks = [...currentBlocks];
        newBlocks[index] = { ...newBlocks[index], [field]: value };
        setFieldValue('timeBlocks', newBlocks);
    };

    return (
        <RBSheet
            ref={sheetRef}
            closeOnDragDown={true}
            closeOnPressMask={true}
            height={hp(85)}
            draggable
            customStyles={{
                wrapper: {
                    backgroundColor: 'rgba(0,0,0,0.5)',
                },
                container: {
                    backgroundColor: currentTheme.background,
                    borderTopLeftRadius: 20,
                    borderTopRightRadius: 20,
                },
                draggableIcon: {
                    backgroundColor: currentTheme.border,
                    width: wp(24),
                    height: hp(0.35),
                },
            }}
        >
            <Formik
                innerRef={formikRef}
                initialValues={initialValues}
                validationSchema={availabilityRuleFormSchema}
                onSubmit={handleSubmit}
                validateOnChange={true}
                validateOnBlur={true}
            >
                {({
                    values,
                    errors,
                    touched,
                    setFieldValue,
                    handleSubmit,
                    isValid,
                }) => (
                    <View style={styles.container}>
                        <View style={styles.header}>
                            <AppText variant={Variant.h3} color={currentTheme.textPrimary}>
                                {existingRule ? 'Edit Availability' : 'Add Availability'}
                            </AppText>
                        </View>

                        <ScrollView
                            style={styles.scrollView}
                            showsVerticalScrollIndicator={false}
                        >
                            {/* Date Range Section */}
                            <View style={styles.section}>
                                <AppText
                                    variant={Variant.bodyLarge}
                                    color={currentTheme.textPrimary}
                                    style={styles.sectionTitle}
                                >
                                    Date Range
                                </AppText>

                                <DatePickerField
                                    label="Start Date"
                                    value={values.startDate || undefined}
                                    onChange={(date: Date) => setFieldValue('startDate', date)}
                                    error={touched.startDate && errors.startDate}
                                    placeholder="Select start date"
                                />

                                <DatePickerField
                                    label="End Date"
                                    value={values.endDate || undefined}
                                    onChange={(date: Date) => setFieldValue('endDate', date)}
                                    error={touched.endDate && errors.endDate}
                                    placeholder="Select end date"
                                    minimumDate={values.startDate || undefined}
                                />
                            </View>

                            {/* Weekday Selection Section */}
                            <View style={styles.section}>
                                <AppText
                                    variant={Variant.bodyLarge}
                                    color={currentTheme.textPrimary}
                                    style={styles.sectionTitle}
                                >
                                    Select Days
                                </AppText>

                                <View style={styles.weekdayContainer}>
                                    {getAllWeekdays().map((weekday) => (
                                        <Chip
                                            key={weekday}
                                            label={getWeekdayAbbreviation(weekday)}
                                            selected={values.weekdays.includes(weekday)}
                                            onPress={() =>
                                                toggleWeekday(
                                                    weekday,
                                                    values.weekdays,
                                                    setFieldValue
                                                )
                                            }
                                            style={styles.weekdayChip}
                                            size="small"
                                        />
                                    ))}
                                </View>

                                {touched.weekdays && errors.weekdays && (
                                    <AppText
                                        variant={Variant.caption}
                                        color="red"
                                        style={styles.errorText}
                                    >
                                        {errors.weekdays as string}
                                    </AppText>
                                )}
                            </View>

                            {/* Time Blocks Section */}
                            <View style={styles.section}>
                                <View style={styles.sectionHeader}>
                                    <AppText
                                        variant={Variant.bodyLarge}
                                        color={currentTheme.textPrimary}
                                    >
                                        Time Blocks
                                    </AppText>
                                    <TouchableOpacity
                                        onPress={() =>
                                            addTimeBlock(values.timeBlocks, setFieldValue)
                                        }
                                        style={styles.addButton}
                                    >
                                        <Ionicons
                                            name="add-circle"
                                            size={24}
                                            color={currentTheme.accentPrimary}
                                        />
                                        <AppText
                                            variant={Variant.bodySmall}
                                            color={currentTheme.accentPrimary}
                                        >
                                            Add Block
                                        </AppText>
                                    </TouchableOpacity>
                                </View>

                                {values.timeBlocks.map((block, index) => (
                                    <View key={block.id} style={styles.timeBlockRow}>
                                        <View style={styles.timePickerRow}>
                                            <TimePickerField
                                                label="Start Time"
                                                value={block.startTime}
                                                onChange={(time: Date) =>
                                                    updateTimeBlock(
                                                        index,
                                                        'startTime',
                                                        time,
                                                        values.timeBlocks,
                                                        setFieldValue
                                                    )
                                                }
                                                error={
                                                    touched.timeBlocks?.[index]?.startTime &&
                                                    (errors.timeBlocks?.[index] as any)
                                                        ?.startTime
                                                }
                                            />

                                            <TimePickerField
                                                label="End Time"
                                                value={block.endTime}
                                                onChange={(time: Date) =>
                                                    updateTimeBlock(
                                                        index,
                                                        'endTime',
                                                        time,
                                                        values.timeBlocks,
                                                        setFieldValue
                                                    )
                                                }
                                                error={
                                                    touched.timeBlocks?.[index]?.endTime &&
                                                    (errors.timeBlocks?.[index] as any)?.endTime
                                                }
                                            />
                                        </View>

                                        {values.timeBlocks.length > 1 && (
                                            <TouchableOpacity
                                                onPress={() =>
                                                    removeTimeBlock(
                                                        index,
                                                        values.timeBlocks,
                                                        setFieldValue
                                                    )
                                                }
                                                style={styles.removeButton}
                                            >
                                                <Ionicons
                                                    name="trash-outline"
                                                    size={20}
                                                    color="#EF4444"
                                                />
                                            </TouchableOpacity>
                                        )}
                                    </View>
                                ))}

                                {touched.timeBlocks && typeof errors.timeBlocks === 'string' && (
                                    <AppText
                                        variant={Variant.caption}
                                        color="red"
                                        style={styles.errorText}
                                    >
                                        {errors.timeBlocks}
                                    </AppText>
                                )}
                            </View>

                            {/* Slot Duration Section */}
                            <View style={styles.section}>
                                <AppText
                                    variant={Variant.bodyLarge}
                                    color={currentTheme.textPrimary}
                                    style={styles.sectionTitle}
                                >
                                    Slot Duration
                                </AppText>

                                <DropDownField
                                    value={slotDurationOptions.find(opt => opt.id === values.slotDuration)}
                                    onChange={(item: any) => setFieldValue('slotDuration', item.id)}
                                    data={slotDurationOptions}
                                    label="Duration per slot"
                                    error={
                                        touched.slotDuration
                                            ? (errors.slotDuration as string)
                                            : undefined
                                    }
                                    multiple={false}
                                />
                            </View>
                        </ScrollView>

                        {/* Save Button */}
                        <View style={styles.footer}>
                            <AppButton
                                text="Save Availability"
                                onPress={() => handleSubmit()}
                                disabled={!isValid}
                            />
                        </View>
                    </View>
                )}
            </Formik>
        </RBSheet>
    );
});

export default memo(AddEditAvailabilitySheet);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: wp(4),
    },
    header: {
        paddingVertical: hp(2),
        borderBottomWidth: 1,
        borderBottomColor: '#E4E4E7',
    },
    scrollView: {
        flex: 1,
        marginTop: hp(2),
    },
    section: {
        marginBottom: hp(3),
    },
    sectionTitle: {
        marginBottom: hp(1.5),
        fontWeight: '600',
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: hp(1.5),
    },
    weekdayContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: wp(2),
    },
    weekdayChip: {
        marginBottom: hp(1),
    },
    timeBlockRow: {
        marginBottom: hp(2),
        position: 'relative',
    },
    timePickerRow: {
        flexDirection: 'row',
        gap: wp(2),
    },
    addButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: wp(1),
    },
    removeButton: {
        position: 'absolute',
        right: 0,
        top: 0,
        padding: wp(2),
    },
    errorText: {
        marginTop: hp(0.5),
    },
    footer: {
        paddingVertical: hp(2),
        borderTopWidth: 1,
        borderTopColor: '#E4E4E7',
    },
});

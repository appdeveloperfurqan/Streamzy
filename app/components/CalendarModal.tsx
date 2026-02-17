import React, { forwardRef, memo, useImperativeHandle, useState } from 'react';
import { View, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import { Calendar, DateData } from 'react-native-calendars';
import { hp, wp } from '@theme/spacing';
import { useUIStore } from '@store/UIStore';
import { darkTheme, lightTheme } from '@theme/colors';
import { AppText, AppButton } from '@core';
import { Variant } from '@core/AppText';
import { Ionicons } from '@expo/vector-icons';

export interface CalendarModalRef {
    open: () => void;
    close: () => void;
}

interface CalendarModalProps {
    mode: 'single' | 'range';
    onConfirm: (dates: { start: Date; end?: Date }) => void;
    selectedStart?: Date;
    selectedEnd?: Date;
    minDate?: Date;
    maxDate?: Date;
    title?: string;
}

const CalendarModal = forwardRef<CalendarModalRef, CalendarModalProps>(
    ({ mode, onConfirm, selectedStart, selectedEnd, minDate, maxDate, title }, ref) => {
        const { theme } = useUIStore();
        const currentTheme = theme === 'dark' ? darkTheme : lightTheme;
        const [visible, setVisible] = useState(false);
        const [startDate, setStartDate] = useState<string | null>(
            selectedStart ? selectedStart.toISOString().split('T')[0] : null
        );
        const [endDate, setEndDate] = useState<string | null>(
            selectedEnd ? selectedEnd.toISOString().split('T')[0] : null
        );

        useImperativeHandle(ref, () => ({
            open: () => {
                setVisible(true);
                setStartDate(selectedStart ? selectedStart.toISOString().split('T')[0] : null);
                setEndDate(selectedEnd ? selectedEnd.toISOString().split('T')[0] : null);
            },
            close: () => setVisible(false),
        }));

        const handleDayPress = (day: DateData) => {
            if (mode === 'single') {
                setStartDate(day.dateString);
                setEndDate(null);
            } else {
                // Range mode
                if (!startDate || (startDate && endDate)) {
                    // Start new selection
                    setStartDate(day.dateString);
                    setEndDate(null);
                } else {
                    // Select end date
                    if (day.dateString < startDate) {
                        // If selected date is before start, swap them
                        setEndDate(startDate);
                        setStartDate(day.dateString);
                    } else {
                        setEndDate(day.dateString);
                    }
                }
            }
        };

        const handleConfirm = () => {
            if (startDate) {
                const start = new Date(startDate);
                const end = endDate ? new Date(endDate) : undefined;
                onConfirm({ start, end });
                setVisible(false);
            }
        };

        const handleCancel = () => {
            setVisible(false);
            // Reset to original values
            setStartDate(selectedStart ? selectedStart.toISOString().split('T')[0] : null);
            setEndDate(selectedEnd ? selectedEnd.toISOString().split('T')[0] : null);
        };

        const getMarkedDates = () => {
            const marked: any = {};

            if (mode === 'single' && startDate) {
                marked[startDate] = {
                    selected: true,
                    selectedColor: currentTheme.accentPrimary,
                };
            } else if (mode === 'range' && startDate) {
                // Mark start date
                marked[startDate] = {
                    startingDay: true,
                    color: currentTheme.accentPrimary,
                    textColor: '#FFFFFF',
                };

                // Mark end date
                if (endDate) {
                    marked[endDate] = {
                        endingDay: true,
                        color: currentTheme.accentPrimary,
                        textColor: '#FFFFFF',
                    };

                    // Mark dates in between
                    const start = new Date(startDate);
                    const end = new Date(endDate);
                    const current = new Date(start);
                    current.setDate(current.getDate() + 1);

                    while (current < end) {
                        const dateString = current.toISOString().split('T')[0];
                        marked[dateString] = {
                            color: currentTheme.accentPrimary + '40',
                            textColor: currentTheme.textPrimary,
                        };
                        current.setDate(current.getDate() + 1);
                    }
                }
            }

            return marked;
        };

        return (
            <Modal
                visible={visible}
                transparent
                animationType="fade"
                onRequestClose={handleCancel}
            >
                <View style={styles.overlay}>
                    <View
                        style={[
                            styles.container,
                            { backgroundColor: currentTheme.background },
                        ]}
                    >
                        {/* Header */}
                        <View
                            style={[
                                styles.header,
                                { borderBottomColor: currentTheme.border },
                            ]}
                        >
                            <AppText variant={Variant.h3} color={currentTheme.textPrimary}>
                                {title || (mode === 'single' ? 'Select Date' : 'Select Date Range')}
                            </AppText>
                            <TouchableOpacity onPress={handleCancel}>
                                <Ionicons
                                    name="close"
                                    size={24}
                                    color={currentTheme.textSecondary}
                                />
                            </TouchableOpacity>
                        </View>

                        {/* Calendar */}
                        <Calendar
                            onDayPress={handleDayPress}
                            markedDates={getMarkedDates()}
                            markingType={mode === 'range' ? 'period' : 'simple'}
                            minDate={minDate?.toISOString().split('T')[0]}
                            maxDate={maxDate?.toISOString().split('T')[0]}
                            theme={{
                                backgroundColor: currentTheme.background,
                                calendarBackground: currentTheme.background,
                                textSectionTitleColor: currentTheme.textSecondary,
                                selectedDayBackgroundColor: currentTheme.accentPrimary,
                                selectedDayTextColor: '#FFFFFF',
                                todayTextColor: currentTheme.accentPrimary,
                                dayTextColor: currentTheme.textPrimary,
                                textDisabledColor: currentTheme.textSecondary + '60',
                                monthTextColor: currentTheme.textPrimary,
                                textMonthFontWeight: '600',
                                textDayFontSize: 16,
                                textMonthFontSize: 18,
                                arrowColor: currentTheme.accentPrimary,
                            }}
                        />

                        {/* Info Text */}
                        {mode === 'range' && (
                            <View style={styles.infoContainer}>
                                <AppText
                                    variant={Variant.bodySmall}
                                    color={currentTheme.textSecondary}
                                    style={styles.infoText}
                                >
                                    {!startDate && 'Tap to select start date'}
                                    {startDate && !endDate && 'Tap to select end date'}
                                    {startDate && endDate && 'Range selected'}
                                </AppText>
                            </View>
                        )}

                        {/* Buttons */}
                        <View style={styles.buttonContainer}>
                            <AppButton
                                text="Cancel"
                                onPress={handleCancel}
                                variant="outline"
                                style={styles.button}
                            />
                            <AppButton
                                text="Confirm"
                                onPress={handleConfirm}
                                disabled={!startDate || (mode === 'range' && !endDate)}
                                style={styles.button}
                            />
                        </View>
                    </View>
                </View>
            </Modal>
        );
    }
);

export default memo(CalendarModal);

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    container: {
        width: wp(90),
        maxHeight: hp(80),
        borderRadius: 16,
        overflow: 'hidden',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: wp(4),
        borderBottomWidth: 1,
    },
    infoContainer: {
        paddingHorizontal: wp(4),
        paddingVertical: hp(1),
        alignItems: 'center',
    },
    infoText: {
        textAlign: 'center',
    },
    buttonContainer: {
        flexDirection: 'row',
        gap: wp(2),
        padding: wp(4),
        borderTopWidth: 1,
        borderTopColor: '#E4E4E7',
    },
    button: {
        flex: 1,
    },
});

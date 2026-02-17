import React, { forwardRef, memo, useImperativeHandle, useState } from 'react';
import { View, StyleSheet, Modal, TouchableOpacity, ScrollView } from 'react-native';
import { hp, wp } from '@theme/spacing';
import { useUIStore } from '@store/UIStore';
import { darkTheme, lightTheme } from '@theme/colors';
import { AppText, AppButton } from '@core';
import { Variant } from '@core/AppText';
import { Ionicons } from '@expo/vector-icons';

export interface TimePickerModalRef {
    open: () => void;
    close: () => void;
}

interface TimePickerModalProps {
    onConfirm: (time: Date) => void;
    selectedTime?: Date;
    title?: string;
}

const TimePickerModal = forwardRef<TimePickerModalRef, TimePickerModalProps>(
    ({ onConfirm, selectedTime, title }, ref) => {
        const { theme } = useUIStore();
        const currentTheme = theme === 'dark' ? darkTheme : lightTheme;
        const [visible, setVisible] = useState(false);

        // Initialize with selected time or current time
        const initialTime = selectedTime || new Date();
        const [hour, setHour] = useState(initialTime.getHours() % 12 || 12);
        const [minute, setMinute] = useState(initialTime.getMinutes());
        const [isPM, setIsPM] = useState(initialTime.getHours() >= 12);

        useImperativeHandle(ref, () => ({
            open: () => {
                const time = selectedTime || new Date();
                setHour(time.getHours() % 12 || 12);
                setMinute(time.getMinutes());
                setIsPM(time.getHours() >= 12);
                setVisible(true);
            },
            close: () => setVisible(false),
        }));

        const handleConfirm = () => {
            const date = new Date();
            const hour24 = isPM ? (hour === 12 ? 12 : hour + 12) : (hour === 12 ? 0 : hour);
            date.setHours(hour24, minute, 0, 0);
            onConfirm(date);
            setVisible(false);
        };

        const handleCancel = () => {
            setVisible(false);
            // Reset to original values
            if (selectedTime) {
                setHour(selectedTime.getHours() % 12 || 12);
                setMinute(selectedTime.getMinutes());
                setIsPM(selectedTime.getHours() >= 12);
            }
        };

        const formatTime = () => {
            const h = hour.toString().padStart(2, '0');
            const m = minute.toString().padStart(2, '0');
            return `${h}:${m} ${isPM ? 'PM' : 'AM'}`;
        };

        const hours = Array.from({ length: 12 }, (_, i) => i + 1);
        const minutes = Array.from({ length: 60 }, (_, i) => i);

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
                                {title || 'Select Time'}
                            </AppText>
                            <TouchableOpacity onPress={handleCancel}>
                                <Ionicons
                                    name="close"
                                    size={24}
                                    color={currentTheme.textSecondary}
                                />
                            </TouchableOpacity>
                        </View>

                        {/* Time Display */}
                        <View style={styles.timeDisplay}>
                            <AppText
                                variant={Variant.h1}
                                color={currentTheme.accentPrimary}
                                style={styles.timeText}
                            >
                                {formatTime()}
                            </AppText>
                        </View>

                        {/* Time Pickers */}
                        <View style={styles.pickerContainer}>
                            {/* Hour Picker */}
                            <View style={styles.pickerColumn}>
                                <AppText
                                    variant={Variant.bodySmall}
                                    color={currentTheme.textSecondary}
                                    style={styles.pickerLabel}
                                >
                                    Hour
                                </AppText>
                                <ScrollView
                                    style={styles.scrollPicker}
                                    showsVerticalScrollIndicator={false}
                                >
                                    {hours.map((h) => (
                                        <TouchableOpacity
                                            key={h}
                                            onPress={() => setHour(h)}
                                            style={[
                                                styles.pickerItem,
                                                {
                                                    backgroundColor:
                                                        h === hour
                                                            ? currentTheme.accentPrimary + '20'
                                                            : 'transparent',
                                                },
                                            ]}
                                        >
                                            <AppText
                                                variant={Variant.bodyLarge}
                                                color={
                                                    h === hour
                                                        ? currentTheme.accentPrimary
                                                        : currentTheme.textPrimary
                                                }
                                                style={styles.pickerItemText}
                                            >
                                                {h.toString().padStart(2, '0')}
                                            </AppText>
                                        </TouchableOpacity>
                                    ))}
                                </ScrollView>
                            </View>

                            {/* Minute Picker */}
                            <View style={styles.pickerColumn}>
                                <AppText
                                    variant={Variant.bodySmall}
                                    color={currentTheme.textSecondary}
                                    style={styles.pickerLabel}
                                >
                                    Minute
                                </AppText>
                                <ScrollView
                                    style={styles.scrollPicker}
                                    showsVerticalScrollIndicator={false}
                                >
                                    {minutes.map((m) => (
                                        <TouchableOpacity
                                            key={m}
                                            onPress={() => setMinute(m)}
                                            style={[
                                                styles.pickerItem,
                                                {
                                                    backgroundColor:
                                                        m === minute
                                                            ? currentTheme.accentPrimary + '20'
                                                            : 'transparent',
                                                },
                                            ]}
                                        >
                                            <AppText
                                                variant={Variant.bodyLarge}
                                                color={
                                                    m === minute
                                                        ? currentTheme.accentPrimary
                                                        : currentTheme.textPrimary
                                                }
                                                style={styles.pickerItemText}
                                            >
                                                {m.toString().padStart(2, '0')}
                                            </AppText>
                                        </TouchableOpacity>
                                    ))}
                                </ScrollView>
                            </View>

                            {/* AM/PM Picker */}
                            <View style={styles.pickerColumn}>
                                <AppText
                                    variant={Variant.bodySmall}
                                    color={currentTheme.textSecondary}
                                    style={styles.pickerLabel}
                                >
                                    Period
                                </AppText>
                                <View style={styles.amPmContainer}>
                                    <TouchableOpacity
                                        onPress={() => setIsPM(false)}
                                        style={[
                                            styles.amPmButton,
                                            {
                                                backgroundColor: !isPM
                                                    ? currentTheme.accentPrimary
                                                    : currentTheme.surface,
                                            },
                                        ]}
                                    >
                                        <AppText
                                            variant={Variant.bodyLarge}
                                            color={!isPM ? '#FFFFFF' : currentTheme.textPrimary}
                                        >
                                            AM
                                        </AppText>
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        onPress={() => setIsPM(true)}
                                        style={[
                                            styles.amPmButton,
                                            {
                                                backgroundColor: isPM
                                                    ? currentTheme.accentPrimary
                                                    : currentTheme.surface,
                                            },
                                        ]}
                                    >
                                        <AppText
                                            variant={Variant.bodyLarge}
                                            color={isPM ? '#FFFFFF' : currentTheme.textPrimary}
                                        >
                                            PM
                                        </AppText>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>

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
                                style={styles.button}
                            />
                        </View>
                    </View>
                </View>
            </Modal>
        );
    }
);

export default memo(TimePickerModal);

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    container: {
        width: wp(90),
        maxHeight: hp(70),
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
    timeDisplay: {
        alignItems: 'center',
        paddingVertical: hp(3),
    },
    timeText: {
        fontWeight: '700',
    },
    pickerContainer: {
        flexDirection: 'row',
        paddingHorizontal: wp(4),
        gap: wp(2),
        height: hp(30),
    },
    pickerColumn: {
        flex: 1,
    },
    pickerLabel: {
        textAlign: 'center',
        marginBottom: hp(1),
        fontWeight: '600',
    },
    scrollPicker: {
        flex: 1,
    },
    pickerItem: {
        paddingVertical: hp(1.5),
        alignItems: 'center',
        borderRadius: 8,
        marginBottom: hp(0.5),
    },
    pickerItemText: {
        fontWeight: '600',
    },
    amPmContainer: {
        gap: hp(1),
        paddingTop: hp(1),
    },
    amPmButton: {
        paddingVertical: hp(2),
        alignItems: 'center',
        borderRadius: 8,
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

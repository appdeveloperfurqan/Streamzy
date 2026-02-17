import React, { memo, useState } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import AppText, { Variant } from './AppText';
import AppInputField from './AppInputField';
import { hp } from '@theme/spacing';
import { useUIStore } from '@store/UIStore';
import { darkTheme, lightTheme } from '@theme/colors';

interface TimePickerFieldProps {
    label?: string;
    value?: Date;
    onChange: (time: Date) => void;
    error?: string;
    placeholder?: string;
}

const TimePickerField: React.FC<TimePickerFieldProps> = ({
    label,
    value,
    onChange,
    error,
    placeholder = 'Select time',
}) => {
    const { theme } = useUIStore();
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;
    const [show, setShow] = useState(false);

    const handleChange = (_event: any, selectedTime?: Date) => {
        setShow(Platform.OS === 'ios');
        if (selectedTime) {
            onChange(selectedTime);
        }
    };

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
        });
    };

    return (
        <View style={styles.container}>
            {label && (
                <AppText
                    variant={Variant.bodyMedium}
                    color={currentTheme.textPrimary}
                    style={styles.label}
                >
                    {label}
                </AppText>
            )}

            <AppInputField
                value={value ? formatTime(value) : ''}
                placeholder={placeholder}
                editable={false}
                handlePressField={() => setShow(true)}
                error={error}
                containerStyle={styles.inputContainer}
            />

            {show && (
                <DateTimePicker
                    value={value || new Date()}
                    mode="time"
                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                    onChange={handleChange}
                    themeVariant={theme}
                />
            )}
        </View>
    );
};

export default memo(TimePickerField);

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    label: {
        marginBottom: hp(1),
    },
    inputContainer: {
        marginBottom: 0,
    },
});

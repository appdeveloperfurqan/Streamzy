import React, { memo, useState } from 'react';
import { View, StyleSheet, Platform, TouchableOpacity } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import AppText, { Variant } from './AppText';
import AppInputField from './AppInputField';
import { hp } from '@theme/spacing';
import { useUIStore } from '@store/UIStore';
import { darkTheme, lightTheme } from '@theme/colors';

interface DatePickerFieldProps {
    label?: string;
    value?: Date;
    onChange: (date: Date) => void;
    error?: any;
    placeholder?: string;
    minimumDate?: Date;
    maximumDate?: Date;
    isDirty?: boolean;
}

const DatePickerField: React.FC<DatePickerFieldProps> = ({
    label,
    value,
    onChange,
    error,
    placeholder = 'Select date',
    minimumDate,
    maximumDate,
    isDirty,
}) => {
    const { theme } = useUIStore();
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;
    const [show, setShow] = useState(false);

    const handleChange = (_event: any, selectedDate?: Date) => {
        setShow(Platform.OS === 'ios');
        if (selectedDate) {
            onChange(selectedDate);
        }
    };

    const formatDate = (date: Date) => {
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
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
                value={value ? formatDate(value) : ''}
                placeholder={placeholder}
                editable={false}
                handlePressField={() => setShow(true)}
                error={error?.message}
            />

            {show && (
                <DateTimePicker
                    value={value || new Date()}
                    mode="date"
                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                    onChange={handleChange}
                    minimumDate={minimumDate}
                    maximumDate={maximumDate}
                    themeVariant={theme}
                />
            )}
        </View>
    );
};

export default memo(DatePickerField);

const styles = StyleSheet.create({
    container: {
        marginBottom: hp(2),
    },
    label: {
        marginBottom: hp(1),
    },
});

import React, { memo, useRef, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { hp, wp } from '@theme/spacing';
import { useUIStore } from '@store/UIStore';
import { darkTheme, lightTheme } from '@theme/colors';
import Pressable from './Pressable';
import AppText, { Variant } from './AppText';

interface PhoneInputProps {
    phoneNumber: string;
    setPhoneNumber?: (value: string) => void;
    error?: string;
    label?: string;
}

const PhoneInput: React.FC<PhoneInputProps> = ({
    phoneNumber,
    setPhoneNumber = () => { },
    error,
    label = 'Phone Number',
}) => {
    const { theme } = useUIStore();
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;
    const inputRef = useRef<TextInput>(null);
    const [isFocused, setIsFocused] = useState(false);

    const handleContainerPress = () => {
        inputRef.current?.focus();
        setIsFocused(true);
    };

    return (
        <View style={styles.outerContainer}>
            <AppText variant={Variant.bodyMedium} color={currentTheme.textPrimary} style={styles.label}>
                {label}
            </AppText>

            <Pressable
                onPress={handleContainerPress}
                style={[
                    styles.container,
                    {
                        borderColor: error ? 'red' : (isFocused ? currentTheme.accentPrimary : currentTheme.border),
                        backgroundColor: currentTheme.surface,
                    },
                ]}
            >
                <AppText variant={Variant.bodyMedium} color={currentTheme.textPrimary}>+92</AppText>

                <TextInput
                    ref={inputRef}
                    keyboardType="number-pad"
                    value={(phoneNumber || '').replace('+92', '')}
                    onChangeText={(text) => setPhoneNumber(`+92${text}`)}
                    placeholder="3XXXXXXXXX"
                    placeholderTextColor={currentTheme.textSecondary}
                    style={[styles.input, { color: currentTheme.textPrimary }]}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setTimeout(() => setIsFocused(false), 100)}
                    maxLength={10}
                />
            </Pressable>

            {error && <AppText variant={Variant.caption} color="red" style={styles.errorText}>{error}</AppText>}
        </View>
    );
};

export default memo(PhoneInput);

const styles = StyleSheet.create({
    outerContainer: {
        marginBottom: hp(2),
    },
    label: {
        marginBottom: hp(1),
    },
    container: {
        flexDirection: 'row',
        gap: wp(2),
        borderRadius: 8,
        height: hp(6.2),
        paddingHorizontal: wp(4),
        alignItems: 'center',
        borderWidth: 1,
    },
    input: {
        flex: 1,
        fontSize: hp(1.8),
    },
    errorText: {
        marginTop: hp(0.5),
    },
});

import React, { memo, useRef, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { colors, getFontSize, hp, wp } from '@/theme';
import { fonts } from '@/assets/fonts';
import globalStyles from '@/styles/globalStyles';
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
    const inputRef = useRef<TextInput>(null);
    const [isFocused, setIsFocused] = useState(false);

    const handleContainerPress = () => {
        inputRef.current?.focus();
        setIsFocused(true);
    };

    return (
        <View style={globalStyles.fieldsMarginBottom}>
            <AppText variant={Variant.bodyMedium} style={globalStyles.label}>
                {label}
            </AppText>

            <Pressable
                onPress={handleContainerPress}
                style={[
                    styles.container,
                    {
                        borderColor: isFocused ? colors.primary : colors.black01,
                        borderWidth: 1,
                        shadowColor: isFocused ? colors.primary : 'transparent',
                        shadowOpacity: isFocused ? 0.4 : 0,
                        shadowRadius: isFocused ? 5 : 0,
                        shadowOffset: { width: 0, height: 0 },
                    },
                ]}
            >
                <AppText variant={Variant.body}>+92</AppText>

                <TextInput
                    ref={inputRef}
                    keyboardType="number-pad"
                    value={(phoneNumber || '').replace('+92', '')}
                    onChangeText={(text) => setPhoneNumber(`+92${text}`)}
                    placeholder="3XXXXXXXXX"
                    placeholderTextColor={colors.black_3}
                    style={styles.input}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setTimeout(() => setIsFocused(false), 100)}
                    maxLength={10}
                />
            </Pressable>

            {error && <AppText style={styles.errorText}>{error}</AppText>}
        </View>
    );
};

export default memo(PhoneInput);

const styles = StyleSheet.create({
    container: {
        ...globalStyles.flexRow,
        gap: wp(2),
        backgroundColor: colors.transparent,
        borderRadius: hp(1),
        height: hp(6.2),
        paddingHorizontal: wp(4),
        alignItems: 'center',
    },
    input: {
        flex: 1,
        fontSize: getFontSize(14),
        fontFamily: fonts.medium,
        color: colors.black,
    },
    errorText: {
        color: colors.red,
        fontSize: getFontSize(12),
        marginTop: hp(0.6),
    },
});

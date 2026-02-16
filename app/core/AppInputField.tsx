import React, { memo, useRef, useState } from 'react';
import {
    TextInput,
    View,
    StyleSheet,
    TouchableOpacity,
    Pressable,
    TextInputProps,
    ViewStyle,
    TextStyle,
    GestureResponderEvent,
} from 'react-native';
import AppText, { Variant } from './AppText';
import { colors, getFontSize, hp, wp } from '@/theme';
import globalStyles from '@/styles/globalStyles';
import VectorIcons, { iconLibName } from '@/theme/vectorIcon';

interface AppInputFieldProps extends TextInputProps {
    label?: string;
    placeholder?: string;
    value?: string;
    onChangeText?: (text: string) => void;
    secureTextEntry?: boolean;
    keyboardType?: TextInputProps['keyboardType'];
    error?: string;
    style?: ViewStyle | ViewStyle[];
    labelStyle?: TextStyle | TextStyle[];
    inputStyle?: TextStyle | TextStyle[];
    wrapperStyle?: ViewStyle | ViewStyle[];
    startIcon?: React.ReactNode;
    endIcon?: React.ReactNode;
    onEndIconPress?: (event: GestureResponderEvent) => void;
    timeInput?: boolean;
    onPressTimeInput?: () => void;
    multiline?: boolean;
    handlePressField?: () => void;
}

const AppInputField: React.FC<AppInputFieldProps> = ({
    label,
    placeholder,
    value,
    onChangeText,
    secureTextEntry = false,
    keyboardType = 'default',
    error,
    style,
    labelStyle,
    inputStyle,
    wrapperStyle,
    startIcon,
    endIcon,
    onEndIconPress,
    timeInput = false,
    onPressTimeInput,
    multiline = false,
    handlePressField,
    ...props
}) => {
    const inputRef = useRef<TextInput>(null);
    const [isFocused, setIsFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handlePress = () => {
        if (handlePressField) {
            handlePressField();
        } else {
            if (timeInput) onPressTimeInput?.();
            else inputRef.current?.focus();
        }
    };

    const renderInputContent = () => {
        if (timeInput) {
            return (
                <AppText
                    numberOfLines={1}
                    style={[
                        styles.input,
                        inputStyle,
                        startIcon ? { paddingLeft: wp(1.5) } : undefined,
                        (endIcon || secureTextEntry) ? { paddingRight: 10 } : undefined,
                    ]}
                >
                    {value || placeholder}
                </AppText>
            );
        }

        return (
            <TextInput
                ref={inputRef}
                style={[
                    globalStyles.input,
                    inputStyle,
                    startIcon ? { paddingLeft: wp(1.5) } : undefined,
                    (endIcon || secureTextEntry) ? { paddingRight: 10 } : undefined,
                ]}
                placeholder={placeholder}
                value={value}
                onChangeText={onChangeText}
                secureTextEntry={secureTextEntry && !showPassword}
                keyboardType={keyboardType}
                placeholderTextColor={colors.black_3}
                multiline={multiline}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                textAlignVertical={multiline ? 'top' : 'center'}
                {...props}
            />
        );
    };

    return (
        <View style={[globalStyles.fieldsMarginBottom, style]}>
            {label && (
                <AppText
                    variant={Variant.bodyMedium}
                    style={[globalStyles.label, labelStyle]}
                >
                    {label}
                </AppText>
            )}

            <Pressable
                onPress={handlePress}
                style={[
                    multiline
                        ? { ...globalStyles.multilineWrapper }
                        : { height: hp(6.2), ...globalStyles.inputWrapper },
                    {
                        borderColor: isFocused ? colors.primary : colors.borderGray2,
                        borderWidth: 1,
                    },
                    wrapperStyle,
                ]}
            >
                {startIcon}
                {renderInputContent()}

                {/* Show password toggle icon if secureTextEntry is true */}
                {secureTextEntry && (
                    <TouchableOpacity
                        onPress={() => setShowPassword(prev => !prev)}
                        hitSlop={globalStyles.hitSlop}
                    >
                        <VectorIcons
                            name={iconLibName.Feather}
                            iconName={showPassword ? 'eye-off' : 'eye'}
                            size={wp(5)}
                            color={colors.black_3}
                        />
                    </TouchableOpacity>
                )}

                {/* If there is a custom endIcon (e.g. clear button) */}
                {!secureTextEntry && endIcon && (
                    <TouchableOpacity
                        onPress={onEndIconPress}
                        hitSlop={globalStyles.hitSlop}
                    >
                        {endIcon}
                    </TouchableOpacity>
                )}
            </Pressable>

            {error && <AppText style={styles.errorText}>{error}</AppText>}
        </View>
    );
};

export default memo(AppInputField);

const styles = StyleSheet.create({
    errorText: {
        color: colors.red,
        fontSize: getFontSize(12),
        marginTop: hp(0.6),
        marginLeft: wp(0.5),
    },
    input: {
        // For timeInput styling
    },
});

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
import { hp, wp } from '@theme/spacing';
import { useUIStore } from '@store/UIStore';
import { darkTheme, lightTheme } from '@theme/colors';
// import VectorIcons, { iconLibName } from '@/theme/vectorIcon';

interface AppInputFieldProps extends Omit<TextInputProps, 'style'> {
    label?: string;
    placeholder?: string;
    value?: string;
    onChangeText?: (text: string) => void;
    secureTextEntry?: boolean;
    keyboardType?: TextInputProps['keyboardType'];
    error?: string;
    containerStyle?: StyleProp<ViewStyle>;
    labelStyle?: StyleProp<TextStyle>;
    inputStyle?: StyleProp<TextStyle>;
    wrapperStyle?: StyleProp<ViewStyle>;
    startIcon?: React.ReactNode;
    endIcon?: React.ReactNode;
    onEndIconPress?: (event: GestureResponderEvent) => void;
    timeInput?: boolean;
    onPressTimeInput?: () => void;
    multiline?: boolean;
    handlePressField?: () => void;
}

// For better typing
import { StyleProp } from 'react-native';

const AppInputField: React.FC<AppInputFieldProps> = ({
    label,
    placeholder,
    value,
    onChangeText,
    secureTextEntry = false,
    keyboardType = 'default',
    error,
    containerStyle,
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
    const { theme } = useUIStore();
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;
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
                        { color: currentTheme.textPrimary },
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
                    styles.textInput,
                    { color: currentTheme.textPrimary },
                    inputStyle,
                    startIcon ? { paddingLeft: wp(1.5) } : undefined,
                    (endIcon || secureTextEntry) ? { paddingRight: 10 } : undefined,
                ]}
                placeholder={placeholder}
                value={value}
                onChangeText={onChangeText}
                secureTextEntry={secureTextEntry && !showPassword}
                keyboardType={keyboardType}
                placeholderTextColor={currentTheme.textSecondary}
                multiline={multiline}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                textAlignVertical={multiline ? 'top' : 'center'}
                {...props}
            />
        );
    };

    return (
        <View style={[styles.container, containerStyle]}>
            {label && (
                <AppText
                    variant={Variant.bodyMedium}
                    color={currentTheme.textPrimary}
                    style={[styles.label, labelStyle]}
                >
                    {label}
                </AppText>
            )}

            <Pressable
                onPress={handlePress}
                style={[
                    styles.inputWrapper,
                    multiline && styles.multilineWrapper,
                    {
                        borderColor: error ? 'red' : (isFocused ? currentTheme.accentPrimary : currentTheme.border),
                        backgroundColor: currentTheme.surface,
                    },
                    wrapperStyle,
                ]}
            >
                {startIcon}
                {renderInputContent()}

                {secureTextEntry && (
                    <TouchableOpacity
                        onPress={() => setShowPassword(prev => !prev)}
                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    >
                        {/* <VectorIcons
                            name={iconLibName.Feather}
                            iconName={showPassword ? 'eye-off' : 'eye'}
                            size={wp(5)}
                            color={currentTheme.textSecondary}
                        /> */}
                    </TouchableOpacity>
                )}

                {!secureTextEntry && endIcon && (
                    <TouchableOpacity
                        onPress={onEndIconPress}
                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    >
                        {endIcon}
                    </TouchableOpacity>
                )}
            </Pressable>

            {error && <AppText variant={Variant.caption} style={styles.errorText} color="red">{error}</AppText>}
        </View>
    );
};

export default memo(AppInputField);

const styles = StyleSheet.create({
    container: {
        marginBottom: hp(2),
    },
    label: {
        marginBottom: hp(1),
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        height: hp(6.2),
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: wp(3),
    },
    multilineWrapper: {
        height: hp(12),
        alignItems: 'flex-start',
        paddingVertical: hp(1),
    },
    textInput: {
        flex: 1,
        fontSize: hp(1.8),
    },
    input: {
        flex: 1,
    },
    errorText: {
        marginTop: hp(0.5),
    },
});

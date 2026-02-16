import React, { useState, useMemo } from 'react';
import { View, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import ScreenWrapper from '@core/ScreenWrapper';
import AppText, { Variant } from '@core/AppText';
import AppButton from '@core/AppButton';
import AppInputField from '@core/AppInputField';
import { useUIStore } from '@store/UIStore';
import { darkTheme, lightTheme } from '@theme/colors';
import { hp, wp } from '@theme/spacing';
import { useRegisterForm } from '@hooks/useAuthForms';
import { Ionicons } from '@expo/vector-icons';

export default function RegisterScreen() {
    const { theme } = useUIStore();
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;
    const router = useRouter();
    const { formik, isLoading } = useRegisterForm();
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // Password strength calculator
    const passwordStrength = useMemo(() => {
        const password = formik.values.password;
        if (!password) return { strength: 0, label: '', color: currentTheme.textSecondary };

        let strength = 0;
        if (password.length >= 8) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;

        const labels = ['Weak', 'Fair', 'Good', 'Strong'];
        const colors = ['#FF3B30', '#FF9500', '#FFCC00', '#34C759'];

        return {
            strength: (strength / 4) * 100,
            label: labels[strength - 1] || 'Weak',
            color: colors[strength - 1] || '#FF3B30',
        };
    }, [formik.values.password]);

    return (
        <ScreenWrapper>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.container}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    {/* Header */}
                    <View style={styles.header}>
                        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                            <Ionicons name="arrow-back" size={24} color={currentTheme.textPrimary} />
                        </TouchableOpacity>
                    </View>

                    {/* Title Section */}
                    <View style={styles.titleSection}>
                        <AppText variant={Variant.h1} style={styles.title}>
                            Create Account
                        </AppText>
                        <AppText variant={Variant.bodyMedium} color={currentTheme.textSecondary}>
                            Join Streamzy and start streaming
                        </AppText>
                    </View>

                    {/* Form Section */}
                    <View style={styles.formSection}>
                        <AppInputField
                            label="Full Name"
                            placeholder="Enter your full name"
                            value={formik.values.fullName}
                            onChangeText={formik.handleChange('fullName')}
                            onBlur={formik.handleBlur('fullName')}
                            error={formik.touched.fullName && formik.errors.fullName ? formik.errors.fullName : undefined}
                            autoCapitalize="words"
                            leftIcon={<Ionicons name="person-outline" size={20} color={currentTheme.textSecondary} />}
                        />

                        <AppInputField
                            label="Username"
                            placeholder="Choose a username"
                            value={formik.values.username}
                            onChangeText={formik.handleChange('username')}
                            onBlur={formik.handleBlur('username')}
                            error={formik.touched.username && formik.errors.username ? formik.errors.username : undefined}
                            autoCapitalize="none"
                            leftIcon={<Ionicons name="at-outline" size={20} color={currentTheme.textSecondary} />}
                            containerStyle={{ marginTop: hp(2) }}
                        />

                        <AppInputField
                            label="Email"
                            placeholder="Enter your email"
                            value={formik.values.email}
                            onChangeText={formik.handleChange('email')}
                            onBlur={formik.handleBlur('email')}
                            error={formik.touched.email && formik.errors.email ? formik.errors.email : undefined}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoComplete="email"
                            leftIcon={<Ionicons name="mail-outline" size={20} color={currentTheme.textSecondary} />}
                            containerStyle={{ marginTop: hp(2) }}
                        />

                        <AppInputField
                            label="Phone Number"
                            placeholder="Enter your phone number"
                            value={formik.values.phone}
                            onChangeText={formik.handleChange('phone')}
                            onBlur={formik.handleBlur('phone')}
                            error={formik.touched.phone && formik.errors.phone ? formik.errors.phone : undefined}
                            keyboardType="phone-pad"
                            leftIcon={<Ionicons name="call-outline" size={20} color={currentTheme.textSecondary} />}
                            containerStyle={{ marginTop: hp(2) }}
                        />

                        <AppInputField
                            label="Password"
                            placeholder="Create a password"
                            value={formik.values.password}
                            onChangeText={formik.handleChange('password')}
                            onBlur={formik.handleBlur('password')}
                            error={formik.touched.password && formik.errors.password ? formik.errors.password : undefined}
                            secureTextEntry={!showPassword}
                            autoCapitalize="none"
                            leftIcon={<Ionicons name="lock-closed-outline" size={20} color={currentTheme.textSecondary} />}
                            rightIcon={
                                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                                    <Ionicons
                                        name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                                        size={20}
                                        color={currentTheme.textSecondary}
                                    />
                                </TouchableOpacity>
                            }
                            containerStyle={{ marginTop: hp(2) }}
                        />

                        {/* Password Strength Indicator */}
                        {formik.values.password && (
                            <View style={styles.strengthContainer}>
                                <View style={styles.strengthBar}>
                                    <View
                                        style={[
                                            styles.strengthFill,
                                            {
                                                width: `${passwordStrength.strength}%`,
                                                backgroundColor: passwordStrength.color,
                                            },
                                        ]}
                                    />
                                </View>
                                <AppText variant={Variant.caption} style={{ color: passwordStrength.color, marginTop: hp(0.5) }}>
                                    {passwordStrength.label}
                                </AppText>
                            </View>
                        )}

                        <AppInputField
                            label="Confirm Password"
                            placeholder="Confirm your password"
                            value={formik.values.confirmPassword}
                            onChangeText={formik.handleChange('confirmPassword')}
                            onBlur={formik.handleBlur('confirmPassword')}
                            error={formik.touched.confirmPassword && formik.errors.confirmPassword ? formik.errors.confirmPassword : undefined}
                            secureTextEntry={!showConfirmPassword}
                            autoCapitalize="none"
                            leftIcon={<Ionicons name="lock-closed-outline" size={20} color={currentTheme.textSecondary} />}
                            rightIcon={
                                <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                                    <Ionicons
                                        name={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'}
                                        size={20}
                                        color={currentTheme.textSecondary}
                                    />
                                </TouchableOpacity>
                            }
                            containerStyle={{ marginTop: hp(2) }}
                        />

                        {/* Terms & Conditions */}
                        <TouchableOpacity
                            style={styles.termsContainer}
                            onPress={() => formik.setFieldValue('acceptTerms', !formik.values.acceptTerms)}
                        >
                            <View style={[styles.checkbox, formik.values.acceptTerms && { backgroundColor: currentTheme.accentPrimary, borderColor: currentTheme.accentPrimary }]}>
                                {formik.values.acceptTerms && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
                            </View>
                            <AppText variant={Variant.caption} color={currentTheme.textSecondary} style={{ flex: 1, marginLeft: wp(2) }}>
                                I agree to the{' '}
                                <AppText variant={Variant.caption} color={currentTheme.accentPrimary}>
                                    Terms & Conditions
                                </AppText>
                                {' '}and{' '}
                                <AppText variant={Variant.caption} color={currentTheme.accentPrimary}>
                                    Privacy Policy
                                </AppText>
                            </AppText>
                        </TouchableOpacity>
                        {formik.touched.acceptTerms && formik.errors.acceptTerms && (
                            <AppText variant={Variant.caption} color="#FF3B30" style={{ marginTop: hp(0.5) }}>
                                {formik.errors.acceptTerms}
                            </AppText>
                        )}

                        <AppButton
                            text={isLoading ? 'Creating Account...' : 'Sign Up'}
                            onPress={formik.handleSubmit}
                            disabled={isLoading}
                            style={{ marginTop: hp(3) }}
                        />
                    </View>

                    {/* Login Link */}
                    <View style={styles.loginSection}>
                        <AppText variant={Variant.bodyMedium} color={currentTheme.textSecondary}>
                            Already have an account?{' '}
                        </AppText>
                        <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
                            <AppText variant={Variant.bodyMedium} color={currentTheme.accentPrimary} style={{ fontWeight: 'bold' }}>
                                Login
                            </AppText>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </ScreenWrapper>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: wp(6),
        paddingBottom: hp(4),
    },
    header: {
        paddingTop: hp(2),
        marginBottom: hp(2),
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
    },
    titleSection: {
        marginBottom: hp(3),
    },
    title: {
        marginBottom: hp(0.5),
    },
    formSection: {
        marginBottom: hp(3),
    },
    strengthContainer: {
        marginTop: hp(1),
    },
    strengthBar: {
        height: 4,
        backgroundColor: '#E5E5EA',
        borderRadius: 2,
        overflow: 'hidden',
    },
    strengthFill: {
        height: '100%',
        borderRadius: 2,
    },
    termsContainer: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginTop: hp(2),
    },
    checkbox: {
        width: 20,
        height: 20,
        borderRadius: 4,
        borderWidth: 2,
        borderColor: '#E5E5EA',
        justifyContent: 'center',
        alignItems: 'center',
    },
    loginSection: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: hp(2),
        marginBottom: hp(2),
    },
});

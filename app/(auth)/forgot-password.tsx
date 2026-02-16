import React from 'react';
import { View, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import ScreenWrapper from '@core/ScreenWrapper';
import AppText, { Variant } from '@core/AppText';
import AppButton from '@core/AppButton';
import AppInputField from '@core/AppInputField';
import { useUIStore } from '@store/UIStore';
import { darkTheme, lightTheme } from '@theme/colors';
import { hp, wp } from '@theme/spacing';
import { useForgotPasswordForm } from '@hooks/useAuthForms';
import { Ionicons } from '@expo/vector-icons';

export default function ForgotPasswordScreen() {
    const { theme } = useUIStore();
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;
    const router = useRouter();
    const { formik, isLoading, emailSent } = useForgotPasswordForm();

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

                    {/* Icon Section */}
                    <View style={styles.iconSection}>
                        <View style={[styles.iconContainer, { backgroundColor: currentTheme.surface }]}>
                            <Ionicons name="lock-closed-outline" size={64} color={currentTheme.accentPrimary} />
                        </View>
                    </View>

                    {/* Title Section */}
                    <View style={styles.titleSection}>
                        <AppText variant={Variant.h1} style={styles.title}>
                            Forgot Password?
                        </AppText>
                        <AppText variant={Variant.bodyMedium} color={currentTheme.textSecondary} style={styles.description}>
                            {emailSent
                                ? 'Check your email for password reset instructions'
                                : 'Enter your email address and we\'ll send you instructions to reset your password'}
                        </AppText>
                    </View>

                    {/* Success State */}
                    {emailSent ? (
                        <View style={styles.successSection}>
                            <View style={[styles.successIcon, { backgroundColor: '#34C759' }]}>
                                <Ionicons name="checkmark" size={48} color="#FFFFFF" />
                            </View>
                            <AppText variant={Variant.h3} style={{ marginTop: hp(2), textAlign: 'center' }}>
                                Email Sent Successfully!
                            </AppText>
                            <AppText variant={Variant.bodyMedium} color={currentTheme.textSecondary} style={{ marginTop: hp(1), textAlign: 'center' }}>
                                Redirecting to login...
                            </AppText>
                        </View>
                    ) : (
                        <>
                            {/* Form Section */}
                            <View style={styles.formSection}>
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
                                />

                                <AppButton
                                    text={isLoading ? 'Sending...' : 'Send Reset Link'}
                                    onPress={formik.handleSubmit}
                                    disabled={isLoading}
                                    style={{ marginTop: hp(3) }}
                                />
                            </View>

                            {/* Login Link */}
                            <View style={styles.loginSection}>
                                <AppText variant={Variant.bodyMedium} color={currentTheme.textSecondary}>
                                    Remember your password?{' '}
                                </AppText>
                                <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
                                    <AppText variant={Variant.bodyMedium} color={currentTheme.accentPrimary} style={{ fontWeight: 'bold' }}>
                                        Login
                                    </AppText>
                                </TouchableOpacity>
                            </View>
                        </>
                    )}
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
    iconSection: {
        alignItems: 'center',
        marginTop: hp(4),
        marginBottom: hp(4),
    },
    iconContainer: {
        width: 120,
        height: 120,
        borderRadius: 60,
        justifyContent: 'center',
        alignItems: 'center',
    },
    titleSection: {
        marginBottom: hp(4),
        alignItems: 'center',
    },
    title: {
        marginBottom: hp(1),
        textAlign: 'center',
    },
    description: {
        textAlign: 'center',
        paddingHorizontal: wp(4),
    },
    formSection: {
        marginBottom: hp(3),
    },
    loginSection: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: hp(4),
    },
    successSection: {
        alignItems: 'center',
        marginTop: hp(4),
    },
    successIcon: {
        width: 96,
        height: 96,
        borderRadius: 48,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

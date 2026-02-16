import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import ScreenWrapper from '@core/ScreenWrapper';
import AppText, { Variant } from '@core/AppText';
import AppButton from '@core/AppButton';
import AppInputField from '@core/AppInputField';
import { useUIStore } from '@store/UIStore';
import { darkTheme, lightTheme } from '@theme/colors';
import { hp, wp } from '@theme/spacing';
import { useLoginForm } from '@hooks/useAuthForms';
import { Ionicons } from '@expo/vector-icons';

export default function LoginScreen() {
    const { theme } = useUIStore();
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;
    const router = useRouter();
    const { formik, isLoading } = useLoginForm();
    const [showPassword, setShowPassword] = useState(false);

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
                    {/* Logo Section */}
                    <View style={styles.logoSection}>
                        <View style={[styles.logoContainer, { backgroundColor: currentTheme.accentPrimary }]}>
                            <Ionicons name="videocam" size={48} color="#FFFFFF" />
                        </View>
                        <AppText variant={Variant.h1} style={styles.appName}>
                            Streamzy
                        </AppText>
                        <AppText variant={Variant.bodyMedium} color={currentTheme.textSecondary} style={styles.tagline}>
                            Go live, connect, inspire
                        </AppText>
                    </View>

                    {/* Welcome Message */}
                    <View style={styles.welcomeSection}>
                        <AppText variant={Variant.h2} style={styles.welcomeText}>
                            Welcome Back!
                        </AppText>
                        <AppText variant={Variant.bodyMedium} color={currentTheme.textSecondary}>
                            Sign in to continue streaming
                        </AppText>
                    </View>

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

                        <AppInputField
                            label="Password"
                            placeholder="Enter your password"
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

                        <TouchableOpacity
                            onPress={() => router.push('/(auth)/forgot-password')}
                            style={styles.forgotPassword}
                        >
                            <AppText variant={Variant.caption} color={currentTheme.accentPrimary}>
                                Forgot Password?
                            </AppText>
                        </TouchableOpacity>

                        <AppButton
                            text={isLoading ? 'Signing in...' : 'Login'}
                            onPress={formik.handleSubmit}
                            disabled={isLoading}
                            style={{ marginTop: hp(3) }}
                        />
                    </View>

                    {/* Divider */}
                    <View style={styles.dividerContainer}>
                        <View style={[styles.divider, { backgroundColor: currentTheme.border }]} />
                        <AppText variant={Variant.caption} color={currentTheme.textSecondary} style={styles.dividerText}>
                            OR
                        </AppText>
                        <View style={[styles.divider, { backgroundColor: currentTheme.border }]} />
                    </View>

                    {/* Social Login Buttons */}
                    <View style={styles.socialSection}>
                        <TouchableOpacity
                            style={[styles.socialButton, { backgroundColor: currentTheme.surface, borderColor: currentTheme.border }]}
                        >
                            <Ionicons name="logo-google" size={24} color={currentTheme.textPrimary} />
                            <AppText variant={Variant.bodyMedium} style={{ marginLeft: wp(2) }}>
                                Google
                            </AppText>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.socialButton, { backgroundColor: currentTheme.surface, borderColor: currentTheme.border }]}
                        >
                            <Ionicons name="logo-apple" size={24} color={currentTheme.textPrimary} />
                            <AppText variant={Variant.bodyMedium} style={{ marginLeft: wp(2) }}>
                                Apple
                            </AppText>
                        </TouchableOpacity>
                    </View>

                    {/* Sign Up Link */}
                    <View style={styles.signupSection}>
                        <AppText variant={Variant.bodyMedium} color={currentTheme.textSecondary}>
                            Don't have an account?{' '}
                        </AppText>
                        <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
                            <AppText variant={Variant.bodyMedium} color={currentTheme.accentPrimary} style={{ fontWeight: 'bold' }}>
                                Sign Up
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
        paddingVertical: hp(4),
    },
    logoSection: {
        alignItems: 'center',
        marginTop: hp(4),
        marginBottom: hp(4),
    },
    logoContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: hp(2),
    },
    appName: {
        marginBottom: hp(0.5),
    },
    tagline: {
        textAlign: 'center',
    },
    welcomeSection: {
        marginBottom: hp(4),
    },
    welcomeText: {
        marginBottom: hp(0.5),
    },
    formSection: {
        marginBottom: hp(3),
    },
    forgotPassword: {
        alignSelf: 'flex-end',
        marginTop: hp(1),
    },
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: hp(3),
    },
    divider: {
        flex: 1,
        height: 1,
    },
    dividerText: {
        marginHorizontal: wp(3),
    },
    socialSection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: hp(4),
        gap: wp(3),
    },
    socialButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: hp(1.5),
        borderRadius: 12,
        borderWidth: 1,
    },
    signupSection: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: hp(2),
    },
});

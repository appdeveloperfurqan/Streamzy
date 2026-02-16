import React from 'react';
import { View, StyleSheet } from 'react-native';
import ScreenWrapper from '@core/ScreenWrapper';
import AppText from '@core/AppText';
import AppButton from '@core/AppButton';
import { useRouter } from 'expo-router';
import { hp, wp } from '@theme/spacing';

export default function ForgotPasswordScreen() {
    const router = useRouter();

    return (
        <ScreenWrapper>
            <View style={styles.container}>
                <AppText variant="h1">Forgot Password</AppText>
                <AppText variant="bodyMedium" style={styles.subtitle}>Reset your Streamzy password</AppText>

                <View style={styles.buttonContainer}>
                    <AppButton text="Send Reset Link" onPress={() => { }} />
                    <AppButton
                        text="Back to Login"
                        secondary
                        onPress={() => router.replace('/login')}
                        style={styles.secondaryButton}
                    />
                </View>
            </View>
        </ScreenWrapper>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: wp(5),
    },
    subtitle: {
        marginTop: hp(1),
        marginBottom: hp(4),
    },
    buttonContainer: {
        width: '100%',
        gap: hp(2),
    },
    secondaryButton: {
        marginTop: hp(1),
    },
});

import React from 'react';
import { View, StyleSheet } from 'react-native';
import ScreenWrapper from '@core/ScreenWrapper';
import AppText from '@core/AppText';
import AppButton from '@core/AppButton';
import { useAuthStore } from '@store/AuthStore';
import { useRouter } from 'expo-router';
import { hp, wp } from '@theme/spacing';

export default function LoginScreen() {
    const { login } = useAuthStore();
    const router = useRouter();

    const handleLogin = () => {
        login({ id: '1', username: 'john_doe', email: 'john@example.com' }, 'dummy_token');
        router.replace('/(main)/(tabs)');
    };

    return (
        <ScreenWrapper>
            <View style={styles.container}>
                <AppText variant="h1">Login</AppText>
                <AppText variant="bodyMedium" style={styles.subtitle}>Welcome to Streamzy</AppText>

                <View style={styles.buttonContainer}>
                    <AppButton text="Login (Mock)" onPress={handleLogin} />
                    <AppButton
                        text="Go to Register"
                        secondary
                        onPress={() => router.push('/register')}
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

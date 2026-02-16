import React from 'react';
import { View, StyleSheet } from 'react-native';
import ScreenWrapper from '@core/ScreenWrapper';
import AppText from '@core/AppText';
import AppHeader from '@core/AppHeader';
import { hp, wp } from '@theme/spacing';
import AppButton from '@core/AppButton';
import { useUIStore } from '@store/UIStore';
import { darkTheme, lightTheme } from '@theme/colors';

const GoLiveScreen = () => {
    const { theme } = useUIStore();
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

    return (
        <ScreenWrapper>
            <AppHeader title="Go Live" showBackButton />
            <View style={styles.container}>
                <View style={[styles.card, { backgroundColor: currentTheme.surface, borderColor: currentTheme.border }]}>
                    <AppText variant="h2" style={styles.title}>Ready to Broadcast?</AppText>
                    <AppText variant="bodyMedium" style={styles.subtitle}>
                        Start your live stream and connect with your audience in real-time.
                    </AppText>

                    <View style={styles.buttonContainer}>
                        <AppButton text="Start Streaming" onPress={() => { }} />
                        <AppButton text="Setup Gear" secondary onPress={() => { }} style={{ marginTop: hp(2) }} />
                    </View>
                </View>
            </View>
        </ScreenWrapper>
    );
};

export default GoLiveScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: wp(5),
        paddingVertical: hp(4),
    },
    card: {
        flex: 1,
        borderRadius: 20,
        borderWidth: 1,
        padding: wp(8),
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        textAlign: 'center',
    },
    subtitle: {
        marginTop: hp(2),
        textAlign: 'center',
        marginBottom: hp(4),
    },
    buttonContainer: {
        width: '100%',
    },
});

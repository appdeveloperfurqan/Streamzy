import React from 'react';
import { View, StyleSheet } from 'react-native';
import ScreenWrapper from '@core/ScreenWrapper';
import AppText from '@core/AppText';
import AppHeader from '@core/AppHeader';
import { hp, wp } from '@theme/spacing';

const HomeScreen = () => {
    return (
        <ScreenWrapper>
            <AppHeader title="Streamzy" />
            <View style={styles.container}>
                <AppText variant="h2" style={styles.title}>Home Feed</AppText>
                <AppText variant="bodyMedium" style={styles.subtitle}>
                    Explore vertical live streams from top creators
                </AppText>
            </View>
        </ScreenWrapper>
    );
};

export default HomeScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: wp(5),
    },
    title: {
        textAlign: 'center',
    },
    subtitle: {
        marginTop: hp(1),
        textAlign: 'center',
    },
});

import React from 'react';
import { View, StyleSheet } from 'react-native';
import ScreenWrapper from '@core/ScreenWrapper';
import AppText from '@core/AppText';
import AppHeader from '@core/AppHeader';
import { hp, wp } from '@theme/spacing';

const DiscoverScreen = () => {
    return (
        <ScreenWrapper>
            <AppHeader title="Discover" />
            <View style={styles.container}>
                <AppText variant="h2" style={styles.title}>Explore Content</AppText>
                <AppText variant="bodyMedium" style={styles.subtitle}>
                    Find new streams, categories, and creators
                </AppText>
            </View>
        </ScreenWrapper>
    );
};

export default DiscoverScreen;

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

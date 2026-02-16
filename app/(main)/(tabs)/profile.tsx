import React, { useCallback } from 'react';
import ScreenWrapper from '@core/ScreenWrapper';
import AppText from '@core/AppText';
import AppButton from '@core/AppButton';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from 'expo-router';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { hp, wp } from '@theme/spacing';

export default function ProfileScreen() {
    const navigation = useNavigation<DrawerNavigationProp<any>>();

    const openDrawer = useCallback(() => {
        navigation.openDrawer();
    }, [navigation]);

    return (
        <ScreenWrapper>
            <View style={styles.container}>
                <AppText variant="h1">Profile</AppText>
                <AppText variant="bodyMedium" style={styles.subtitle}>Your stats and settings</AppText>

                <View style={styles.buttonContainer}>
                    <AppButton text="Manage Account" onPress={openDrawer} />
                    <AppButton text="Edit Profile" secondary onPress={() => { }} style={{ marginTop: hp(2) }} />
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
    }
});

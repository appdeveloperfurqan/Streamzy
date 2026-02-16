import React, { ReactNode } from 'react';
import { View, Image, StyleSheet, Pressable, ImageSourcePropType } from 'react-native';
import AppText, { Variant } from './AppText';
import { colors, getFontSize, hp } from '@/theme';
import images from '@/assets/images';


interface AppHeaderProps {
    title: string;
    leftIcon?: ReactNode;
}

const AppHeader: React.FC<AppHeaderProps> = ({ title, leftIcon }) => {


    return (
        <View style={styles.container}>
            <Pressable
                onPress={() => { }}
                style={styles.pressable}
            >
                {/* <Image source={images.AppLogo as ImageSourcePropType} style={styles.logo} /> */}
                <AppText
                    style={styles.title}
                    variant={Variant.title}
                    color={colors.primary}
                >
                    {title}
                </AppText>
            </Pressable>
            {leftIcon}
        </View>
    );
};

export default AppHeader;

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: hp(1.5),
    },
    pressable: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    logo: {
        width: hp(3.2),
        height: hp(3.2),
        resizeMode: 'contain',
        alignSelf: 'center',
    },
    title: {
        marginLeft: hp(0.8),
        marginBottom: 0,
        fontSize: getFontSize(26),
    },
});

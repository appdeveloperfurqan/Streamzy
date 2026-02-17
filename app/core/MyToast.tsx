import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';
import AppText, { Variant } from './AppText';
import { hp, wp } from '@theme/spacing';
import { useUIStore } from '@store/UIStore';
import { darkTheme, lightTheme } from '@theme/colors';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

interface ToastProps {
    message: string;
    type?: ToastType;
    duration?: number;
    onHide?: () => void;
    position?: 'top' | 'bottom';
}

const { width } = Dimensions.get('window');

const Toast: React.FC<ToastProps> = ({
    message,
    type = 'info',
    duration = 3000,
    onHide,
    position = 'top',
}) => {
    const { theme } = useUIStore();
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;
    const translateY = useRef(new Animated.Value(position === 'top' ? -100 : 100)).current;
    const opacity = useRef(new Animated.Value(0)).current;

    const getBackgroundColor = () => {
        switch (type) {
            case 'success':
                return '#10B981';
            case 'error':
                return '#EF4444';
            case 'warning':
                return '#F59E0B';
            case 'info':
            default:
                return currentTheme.accentPrimary;
        }
    };

    useEffect(() => {
        Animated.parallel([
            Animated.timing(translateY, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true,
            }),
            Animated.timing(opacity, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true,
            }),
        ]).start();

        const timer = setTimeout(() => {
            Animated.parallel([
                Animated.timing(translateY, {
                    toValue: position === 'top' ? -100 : 100,
                    duration: 300,
                    useNativeDriver: true,
                }),
                Animated.timing(opacity, {
                    toValue: 0,
                    duration: 300,
                    useNativeDriver: true,
                }),
            ]).start(() => {
                onHide?.();
            });
        }, duration);

        return () => clearTimeout(timer);
    }, [duration, onHide, position, translateY, opacity]);

    return (
        <Animated.View
            style={[
                styles.container,
                position === 'top' ? styles.topPosition : styles.bottomPosition,
                {
                    backgroundColor: getBackgroundColor(),
                    transform: [{ translateY }],
                    opacity,
                },
            ]}
        >
            <AppText variant={Variant.bodyMedium} color="#FFFFFF" style={styles.message}>
                {message}
            </AppText>
        </Animated.View>
    );
};

export default Toast;

// Toast Manager Hook
let toastRef: ((props: ToastProps) => void) | null = null;

export const setToastRef = (ref: (props: ToastProps) => void) => {
    toastRef = ref;
};

export const showToast = (props: Omit<ToastProps, 'onHide'>) => {
    if (toastRef) {
        toastRef(props);
    }
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        left: wp(4),
        right: wp(4),
        paddingHorizontal: wp(4),
        paddingVertical: hp(1.5),
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        zIndex: 9999,
    },
    topPosition: {
        top: hp(6),
    },
    bottomPosition: {
        bottom: hp(6),
    },
    message: {
        textAlign: 'center',
    },
});

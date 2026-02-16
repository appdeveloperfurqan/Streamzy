import { Drawer } from 'expo-router/drawer';
import { useUIStore } from '@store/UIStore';
import { darkTheme, lightTheme } from '@theme/colors';

export default function MainLayout() {
    const { theme } = useUIStore();
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

    return (
        <Drawer
            screenOptions={{
                headerShown: false,
                drawerStyle: {
                    backgroundColor: currentTheme.background,
                    width: '80%',
                },
                drawerActiveTintColor: currentTheme.accentPrimary,
                drawerInactiveTintColor: currentTheme.textSecondary,
            }}
        >
            <Drawer.Screen
                name="(tabs)"
                options={{
                    drawerLabel: 'Home',
                    title: 'Home',
                }}
            />
            <Drawer.Screen
                name="wallet"
                options={{
                    drawerLabel: 'Wallet',
                    title: 'Wallet',
                }}
            />
            <Drawer.Screen
                name="transactions"
                options={{
                    drawerLabel: 'Transaction History',
                    title: 'Transactions',
                }}
            />
            <Drawer.Screen
                name="gifts"
                options={{
                    drawerLabel: 'Gift History',
                    title: 'Gifts',
                }}
            />
            <Drawer.Screen
                name="settings"
                options={{
                    drawerLabel: 'Settings',
                    title: 'Settings',
                }}
            />
        </Drawer>
    );
}

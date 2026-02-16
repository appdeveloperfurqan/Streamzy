import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useUIStore } from '@store/UIStore';
import { darkTheme, lightTheme } from '@theme/colors';
import GoLiveButton from '@components/stream/GoLiveButton';
import { hp } from '@theme/spacing';

export default function TabsLayout() {
    const { theme } = useUIStore();
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: currentTheme.background,
                    borderTopColor: currentTheme.border,
                    height: hp(8),
                    paddingBottom: hp(1),
                },
                tabBarActiveTintColor: currentTheme.accentPrimary,
                tabBarInactiveTintColor: currentTheme.textSecondary,
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    tabBarLabel: 'Home',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="home-outline" size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="discover"
                options={{
                    tabBarLabel: 'Discover',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="search-outline" size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="go-live"
                options={{
                    tabBarLabel: '',
                    tabBarIcon: () => null,
                    tabBarButton: (props) => (
                        <GoLiveButton onPress={props.onPress as any} />
                    ),
                }}
            />
            <Tabs.Screen
                name="inbox"
                options={{
                    tabBarLabel: 'Inbox',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="notifications-outline" size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    tabBarLabel: 'Profile',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="person-outline" size={size} color={color} />
                    ),
                }}
            />
        </Tabs>
    );
}

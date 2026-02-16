import React, { ReactNode, memo } from "react"
import {
    View,
    StyleSheet,
    StatusBar,
    StyleProp,
    ViewStyle,
    StatusBarStyle,
} from "react-native"
import { darkTheme, lightTheme } from "@theme/colors"
import { useUIStore } from "@store/UIStore"
import { SafeAreaView } from "react-native-safe-area-context"

interface ScreenWrapperProps {
    children: ReactNode
    backgroundColor?: string
    style?: StyleProp<ViewStyle>
    statusBarColor?: StatusBarStyle
    withoutStatusBar?: boolean
}

const ScreenWrapper: React.FC<ScreenWrapperProps> = ({
    children,
    backgroundColor,
    style = {},
    statusBarColor,
    withoutStatusBar = false,
}) => {
    const { theme } = useUIStore()
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme

    const Wrapper = withoutStatusBar ? View : SafeAreaView
    const finalBackgroundColor = backgroundColor || currentTheme.background
    const finalStatusBarColor = statusBarColor || (theme === 'dark' ? 'light-content' : 'dark-content')

    return (
        <Wrapper style={[styles.wrapper, { backgroundColor: finalBackgroundColor }]}>
            <StatusBar barStyle={finalStatusBarColor} backgroundColor={finalBackgroundColor} />
            <View style={[styles.container, { backgroundColor: finalBackgroundColor }, style]}>
                {children}
            </View>
        </Wrapper>
    )
}

export default memo(ScreenWrapper)

const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
    },
    container: {
        flex: 1,
    },
})

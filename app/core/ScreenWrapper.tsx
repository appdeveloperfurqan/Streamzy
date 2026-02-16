// import React, { ReactNode, memo } from "react"
// import {
//   View,
//   StyleSheet,
//   StatusBar,
//   SafeAreaView,
//   StyleProp,
//   ViewStyle,
//   StatusBarStyle,
// } from "react-native"
// import { colors } from "@/theme"

// interface ScreenWrapperProps {
//   children: ReactNode
//   backgroundColor?: string
//   style?: StyleProp<ViewStyle>
//   statusBarColor?: StatusBarStyle
//   withoutStatusBar?: boolean
// }

// const ScreenWrapper: React.FC<ScreenWrapperProps> = ({
//   children,
//   backgroundColor = colors.grayBg,
//   style = {},
//   statusBarColor = "dark-content",
//   withoutStatusBar = false,
// }) => {
//   const Wrapper = withoutStatusBar ? View : SafeAreaView

//   return (
//     <Wrapper style={[styles.wrapper, {  backgroundColor: colors.grayBg  }]}>
//       {withoutStatusBar ? (
//         <StatusBar />
//       ) : (
//         <StatusBar barStyle={statusBarColor}  backgroundColor={colors.black}/>
//       )}
//       <View style={[styles.container, { backgroundColor: colors.grayBg }, style]}>
//         {children}
//       </View>
//     </Wrapper>
//   )
// }

// export default memo(ScreenWrapper)

// const styles = StyleSheet.create({
//   wrapper: {
//     flex: 1,
//   },
//   container: {
//     flex: 1,
//   },
// })

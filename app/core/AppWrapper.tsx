// import React, { memo, ReactNode } from 'react';
// import { View, StyleSheet, StatusBar, ViewStyle, StatusBarStyle } from 'react-native';
// import { colors, hp } from '@/theme';
// import { isIOS } from '@/utilities/helperFunctions';
// import { SafeAreaView } from 'react-native-safe-area-context';

// interface AppWrapperProps {
//   children: ReactNode;
//   backgroundColor?: string;
//   style?: ViewStyle | ViewStyle[];
//   statusBarColor?: StatusBarStyle;
//   withoutStatusBar?: boolean;
// }

// const AppWrapper: React.FC<AppWrapperProps> = ({
//   children,
//   backgroundColor = colors.grayBg,
//   style = {},
//   statusBarColor = 'dark-content',
//   withoutStatusBar = false,
// }) => {
//   const Wrapper = withoutStatusBar ? View : SafeAreaView;

//   return (
//     <Wrapper style={[styles.wrapper, { backgroundColor }]}>
//       {withoutStatusBar ? (
//         <StatusBar />
//       ) : (
//         <StatusBar
//           barStyle={statusBarColor}
//           backgroundColor={backgroundColor}

//         />
//       )}
//       <View style={[styles.container, { backgroundColor }, style]}>
//         {children}
//       </View>
//     </Wrapper>
//   );
// };

// export default memo(AppWrapper);

// const styles = StyleSheet.create({
//   wrapper: {
//     flex: 1,
//   },
//   container: {
//     flex: 1,
//     marginTop: isIOS ? 0 : hp(2),
//   },
// });

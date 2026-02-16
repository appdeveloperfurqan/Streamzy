// import React, { memo } from "react";
// import { StyleSheet, View, ViewStyle, StyleProp } from "react-native";
// import AppText from "./AppText";
// import { colors, hp, wp } from "@/theme";

// type EmptyListProps = {
//   title: string;
//   lottie?: object; // could also use AnimationObject type from 'lottie-react-native' if available
//   style?: StyleProp<ViewStyle>;
// };

// const EmptyList: React.FC<EmptyListProps> = ({ title, lottie, style }) => {
//   return (
//     <View style={[styles.container, style]}>
//       <AppText color={colors.textGray} style={{ textAlign: "center" }}>
//         {title}
//       </AppText>
//     </View>
//   );
// };

// export default memo(EmptyList);

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     alignItems: "center",
//     paddingTop: hp(2),
//     gap: hp(2),
//     paddingHorizontal: wp(4),
//   },
//   imageStyle: {
//     height: wp(55),
//     width: wp(55),
//     resizeMode: "contain",
//   },
// });

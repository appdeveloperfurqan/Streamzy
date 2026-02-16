// import React, { memo, ReactNode } from 'react';
// import { Text, StyleSheet, TextProps, StyleProp, TextStyle } from 'react-native';
// import { fonts } from '@/assets/fonts';
// import { colors, getFontSize } from '@/theme';

// export const Variant = {
//   title: 'title',
//   subTitle: 'subTitle',
//   subTitleBold: 'subTitleBold',
//   subTitleMedium: 'subTitleMedium',
//   regularFont: 'regularFont',
//   regularFontBold: 'regularFontBold',
//   regularFontSemiBold: 'regularFontSemiBold',
//   bodyLargeBold: 'bodyLargeBold',
//   regularFontMedium: 'regularFontMedium',
//   body: 'body',
//   bodyMedium: 'bodyMedium',
//   lightBody: 'lightBody',
//   bodybold: 'bodybold',
//   bodySemiBold: 'bodySemiBold',
//   caption: 'caption',
//   boldCaption: 'boldCaption',
//   captionSemi: 'captionSemi',
//   captionLight: 'captionLight',
//   captionMedium: 'captionMedium',
//   smallCaption: 'smallCaption',
//   smallCaptionLight: 'smallCaptionLight',
//   bodyLargeExtaBold: 'bodyLargeExtaBold',
//   bodyLargeRegular: 'bodyLargeRegular',
//   smallerFont: 'smallerFont',
// } as const;

// export type VariantType = typeof Variant[keyof typeof Variant];

// interface AppTextProps extends TextProps {
//   children: ReactNode;
//   variant?: VariantType;
//   color?: string;
//   style?: StyleProp<TextStyle>;
// }

// const AppText: React.FC<AppTextProps> = ({
//   children,
//   variant = 'body',
//   color = colors.black,
//   style,
//   ...props
// }) => {
//   return (
//     <Text style={[styles[variant], { color }, style]} {...props}>
//       {children}
//     </Text>
//   );
// };

// export default memo(AppText);

// const styles = StyleSheet.create({
//   title: {
//     fontSize: getFontSize(24),
//     fontFamily: fonts.semiBold,
//   },
//   subTitleBold: {
//     fontSize: getFontSize(18),
//     fontFamily: fonts.bold,
//   },
//   subTitleMedium: {
//     fontSize: getFontSize(18),
//     fontFamily: fonts.medium,
//   },
//   subTitle: {
//     fontSize: getFontSize(18),
//     fontFamily: fonts.semiBold,
//   },
//   regularFont: {
//     fontSize: getFontSize(16),
//     fontFamily: fonts.regular,
//   },
//   regularFontMedium: {
//     fontSize: getFontSize(16),
//     fontFamily: fonts.medium,
//   },
//   regularFontBold: {
//     fontSize: getFontSize(16),
//     fontFamily: fonts.bold,
//   },
//   regularFontSemiBold: {
//     fontSize: getFontSize(17),
//     fontFamily: fonts.semiBold,
//   },
//   bodyLargeBold: {
//     fontSize: getFontSize(15),
//     fontFamily: fonts.bold,
//   },
//   bodyLargeRegular: {
//     fontSize: getFontSize(15),
//     fontFamily: fonts.semiBold,
//   },
//   bodyLargeExtaBold: {
//     fontSize: getFontSize(15),
//     fontFamily: fonts.bold,
//   },
//   body: {
//     fontSize: getFontSize(14),
//     fontFamily: fonts.regular,
//   },
//   lightBody: {
//     fontSize: getFontSize(14),
//     fontFamily: fonts.light,
//   },
//   bodyMedium: {
//     fontSize: getFontSize(14),
//     fontFamily: fonts.medium,
//   },
//   bodybold: {
//     fontSize: getFontSize(14),
//     fontFamily: fonts.bold,
//   },
//   bodySemiBold: {
//     fontSize: getFontSize(14),
//     fontFamily: fonts.semiBold,
//   },
//   caption: {
//     fontSize: getFontSize(12),
//     fontFamily: fonts.regular,
//   },
//   captionMedium: {
//     fontSize: getFontSize(12),
//     fontFamily: fonts.medium,
//   },
//   captionLight: {
//     fontSize: getFontSize(12),
//     fontFamily: fonts.light,
//   },
//   boldCaption: {
//     fontSize: getFontSize(12),
//     fontFamily: fonts.bold,
//   },
//   captionSemi: {
//     fontSize: getFontSize(12),
//     fontFamily: fonts.semiBold,
//   },
//   smallCaption: {
//     fontSize: getFontSize(10),
//     fontFamily: fonts.regular,
//   },
//   smallCaptionLight: {
//     fontSize: getFontSize(10),
//     fontFamily: fonts.light,
//   },
//   smallerFont: {
//     fontSize: getFontSize(8),
//     fontFamily: fonts.regular,
//   },
// });

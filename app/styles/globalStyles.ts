// src/styles/globalStyles.js
// import { hp } from 'app/theme';
import { palette } from '@theme/colors';
import { colors } from '@theme/index';
import { hp, wp } from '@theme/spacing';

import { StyleSheet } from 'react-native';

const globalStyles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: wp(4),
    paddingBottom: hp(4),
    backgroundColor: palette.accentPrimary
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rowCenter: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rowJustify: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowStartJustify: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  columnJustify: {
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  columnCenter: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  flexRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flexRowWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  flexRowGap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(2),
  },
  flexRowStart: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  flexColumn: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  flexJustifyStart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  flexJustifyEnd: {
    alignItems: 'flex-end',
  },
  absoluteZero: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  authLogo: {
    height: wp(10),
    width: wp(55),
    resizeMode: 'contain',
    alignSelf: 'center',
    marginVertical: hp(4),
  },
  errorText: {
    // color: colors.red,
    // fontSize: getFontSize(12),
    marginBottom: hp(1),
    // fontFamily: fonts.regular,
  },
  inputFieldIcon: {
    height: hp(2.3),
    width: hp(2.3),
  },
  error: {
    // color: colors.red,
    // fontSize: getFontSize(12),
    marginTop: hp(0.6),
    marginLeft: wp(0.5),
  },
  label: {
    marginLeft: wp(0.5),
    marginBottom: hp(1),
  },
  fieldsMarginBottom: {
    marginBottom: hp(1.5),
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: hp(1),
    paddingHorizontal: wp(3),
    // backgroundColor: colors.transparent,
    // borderColor: colors.borderGray,
    borderWidth: 1,
    justifyContent: 'space-between',
    height: hp(6.2)
  },
  multilineWrapper: {
    flexDirection: 'row',
    borderRadius: hp(1.4),
    paddingHorizontal: wp(3),
    height: hp(14),
    alignItems: 'flex-start',
    paddingVertical: hp(1),
    borderWidth: 1,
    // borderColor: colors.primary,
    // backgroundColor: colors.transparent
  },
  input: {
    flex: 1,
    // fontSize: getFontSize(14),
    // fontFamily: fonts.regular,
    // color: colors.black
  },
  userImage: {
    height: wp(11),
    width: wp(11),
    borderRadius: wp(11 / 2),
  },
  hitSlop: {
    top: hp(0.8),
    left: hp(0.8),
    right: hp(0.8),
    bottom: hp(0.8),
  },
  authContainer: {
    width: '100%',
    // backgroundColor: colors.black,
    borderTopLeftRadius: hp(4),
    borderTopRightRadius: hp(4),
    paddingHorizontal: wp(5),
    paddingVertical: hp(2.5),
    gap: hp(2.8),
  },
  progressBg: {
    marginTop: hp(0.5),
    height: hp(0.8),
    // backgroundColor: colors.grayD8,
    borderRadius: wp(2),
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    // backgroundColor: colors.primary,
    borderRadius: wp(2),
  },
  avatarContainer: {
    width: hp(10),
    height: hp(10),

    borderRadius: hp(5),
    // backgroundColor: colors.borderGray,
    alignItems: "center",
    justifyContent: "center",
  },
  editIconContainer: {
    position: "absolute",
    bottom: 0,
    right: 0,
    // backgroundColor: colors.primary,
    padding: hp(0.7),
    borderRadius: hp(4),
  },
  divider: {
    height: 1,
    // backgroundColor: colors.borderGray2,
    marginTop: hp(1.5),
    marginBottom: hp(0.5),
  },
  cardContainer: {
    marginVertical: hp(1),
    borderWidth: 1,
    // borderColor: colors.borderGray,
    borderRadius: wp(4),
    padding: wp(3),
    gap: hp(1),
  },
  deleteButton: {
    height: hp(6.2),
    width: hp(6.2),
    borderRadius: hp(1),
    backgroundColor: "#feeceb",
    alignItems: "center",
    justifyContent: "center",
  },
  addTask: {
    width: wp(48),
    alignSelf: "flex-start",
    // backgroundColor: colors.blue,
    // marginTop: hp(1)
  },
  senderImage: {
    width: hp(4),
    height: hp(4),
    borderRadius: hp(3.5),
    resizeMode: 'contain',
    marginRight: hp(1),
  },
  senderName: {
    textAlign: "left",
    marginBottom: wp(1)
  },
  forwardedStyle: {
    paddingVertical: wp(1.2),
    paddingHorizontal: wp(2),
    borderTopLeftRadius: hp(1.2),
    borderTopRightRadius: hp(1.2),
  }
});

export default globalStyles;

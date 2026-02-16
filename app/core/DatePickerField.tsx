// import React, { useState, useCallback } from 'react';
// import {
//   Platform,
//   TouchableOpacity,
//   View,
//   Modal,
//   ViewStyle,
//   StyleProp,
// } from 'react-native';
// import DateTimePicker, {
//   DateTimePickerEvent,
// } from '@react-native-community/datetimepicker';
// import AppText, { Variant } from '@/core/AppText';
// import { colors, hp, wp } from '@/theme';
// import globalStyles from '@/styles/globalStyles';
// import VectorIcons, { iconLibName } from '@/theme/vectorIcon';
// import { CalendarBlack } from '@/assets/svg';

// const MODES = {
//   date: 'date',
//   time: 'time',
//   datetime: 'datetime',
// } as const;

// type Mode = keyof typeof MODES;

// interface DatePickerFieldProps {
//   value?: string | Date;
//   onChange: (isoDate: string) => void;
//   mode?: Mode;
//   label?: string;
//   placeholder?: string;
//   error?: string;
//   wrapperStyle?: ViewStyle | ViewStyle[];
//   style?: StyleProp<ViewStyle>;
//   // Allow passing other DateTimePicker props
//   [key: string]: any;
// }

// const formatDisplay = (isoOrDate: string | Date, mode: Mode): string => {
//   if (!isoOrDate) return '';
//   const date = isoOrDate instanceof Date ? isoOrDate : new Date(isoOrDate);

//   switch (mode) {
//     case 'time':
//       return date.toLocaleTimeString([], {
//         hour: '2-digit',
//         minute: '2-digit',
//       });
//     case 'datetime':
//       return date.toLocaleString([], {
//         dateStyle: 'short',
//         timeStyle: 'short',
//       });
//     default:
//       return date.toLocaleDateString();
//   }
// };

// const DatePickerField: React.FC<DatePickerFieldProps> = ({
//   value,
//   onChange,
//   mode = 'date',
//   label,
//   placeholder = 'Select',
//   error,
//   style,
//   wrapperStyle,
//   ...restProps
// }) => {
//   const [showPicker, setShowPicker] = useState(false);
//   const [androidPhase, setAndroidPhase] = useState<Mode>('date');
//   const [tempDate, setTempDate] = useState<Date>(
//     value ? new Date(value) : new Date()
//   );

//   const openPicker = () => {
//     if (mode === 'datetime' && Platform.OS === 'android') {
//       setAndroidPhase('date');
//     } else {
//       setAndroidPhase(mode);
//     }
//     setShowPicker(true);
//   };

//   const closePicker = () => setShowPicker(false);

//   const handleAndroidChange = (
//     _event: DateTimePickerEvent,
//     selected?: Date
//   ) => {
//     if (!_event || _event.type === 'dismissed') {
//       closePicker();
//       return;
//     }

//     if (mode === 'datetime') {
//       if (androidPhase === 'date') {
//         const picked = selected || new Date();
//         setTempDate(picked);
//         setAndroidPhase('time');
//       } else {
//         const merged = new Date(tempDate);
//         const picked = selected || new Date();
//         merged.setHours(picked.getHours());
//         merged.setMinutes(picked.getMinutes());
//         merged.setSeconds(picked.getSeconds());
//         closePicker();
//         onChange(merged.toISOString());
//       }
//     } else {
//       const picked = selected || new Date();
//       closePicker();
//       onChange(picked.toISOString());
//     }
//   };

//   const handleIOSChange = useCallback(
//     (_event: DateTimePickerEvent, selected?: Date) => {
//       if (selected) {
//         onChange(selected.toISOString());
//       }
//     },
//     [onChange]
//   );

//   const displayValue = value ? formatDisplay(value, mode) : placeholder;
//   const pickerValue = value ? new Date(value) : new Date();
//   const currentMode = Platform.OS === 'android' ? androidPhase : mode;

//   return (
//     <View style={[globalStyles.fieldsMarginBottom, wrapperStyle]}>
//       {label && (
//         <AppText variant={Variant.bodyMedium} style={globalStyles.label}>
//           {label}
//         </AppText>
//       )}

//       <TouchableOpacity
//         onPress={openPicker}
//         activeOpacity={0.9}
//         style={[
//           globalStyles.inputWrapper,
//           {
//             borderWidth: 1.5,
//             borderColor: showPicker ? colors.primary : colors.black01,
//             shadowColor: showPicker ? colors.primary : 'transparent',
//             shadowOpacity: showPicker ? 0.2 : 0,
//             shadowRadius: showPicker ? 5 : 0,
//             shadowOffset: { width: 0, height: 0 },
//             elevation: showPicker ? 3 : 0,
//             backgroundColor: colors.transparent,
//             height: hp(6.2),
//           },
//           style,
//         ]}
//       >
//         <AppText color={value ? colors.black : colors.black_3}>
//           {displayValue}
//         </AppText>
//         <CalendarBlack height={wp(5)} width={wp(5)} />
//       </TouchableOpacity>

//       {error && <AppText style={globalStyles.error}>{error}</AppText>}

//       {showPicker && Platform.OS === 'android' && (
//         <DateTimePicker
//           value={pickerValue}
//           mode={currentMode}
//           display="default"
//           onChange={handleAndroidChange}
//           {...restProps}
//         />
//       )}

//       {Platform.OS === 'ios' && showPicker && (
//         <Modal transparent animationType="slide">
//           <View
//             style={{
//               flex: 1,
//               justifyContent: 'flex-end',
//               backgroundColor: 'rgba(0,0,0,0.3)',
//             }}
//           >
//             <View
//               style={{
//                 backgroundColor: 'white',
//                 paddingVertical: 30,
//                 justifyContent: 'center',
//                 alignItems: 'center',
//               }}
//             >
//               <DateTimePicker
//                 value={pickerValue}
//                 mode={mode}
//                 display={mode === 'time' ? 'spinner' : 'spinner'}
//                 onChange={handleIOSChange}
//                 themeVariant="light"
//                 {...restProps}
//               />
//               <TouchableOpacity
//                 onPress={closePicker}
//                 style={{ padding: 12, alignItems: 'center' }}
//               >
//                 <AppText
//                   variant={Variant.bodyLargeBold}
//                   color={colors.secondary}
//                 >
//                   Done
//                 </AppText>
//               </TouchableOpacity>
//             </View>
//           </View>
//         </Modal>
//       )}
//     </View>
//   );
// };

// export default DatePickerField;

import React, { forwardRef, memo, ReactNode } from 'react';
import {
  ScrollView,
  ScrollViewProps,
  StyleProp,
  ViewStyle,
  NativeSyntheticEvent,
  NativeScrollEvent
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

interface ScrollableProps extends Omit<ScrollViewProps, 'style'> {
  children: ReactNode;
  hasInput?: boolean;
  horizontal?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<ViewStyle>;
  onScroll?: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
}

const Scrollable = forwardRef<ScrollView, ScrollableProps>(
  ({ children, hasInput, horizontal, containerStyle, style, onScroll, ...rest }, ref) => {
    if (hasInput) {
      return (
        <KeyboardAwareScrollView
          ref={ref as any} // KeyboardAwareScrollView's ref type differs
          onScroll={onScroll}
          overScrollMode="never"
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={containerStyle}
          horizontal={horizontal}
          style={style}
          bounces={false}
          {...rest}
        >
          {children}
        </KeyboardAwareScrollView>
      );
    } else {
      return (
        <ScrollView
          ref={ref}
          onScroll={onScroll}
          overScrollMode="never"
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={containerStyle}
          horizontal={horizontal}
          bounces={false}
          style={style}
          {...rest}
        >
          {children}
        </ScrollView>
      );
    }
  }
);

export default memo(Scrollable);

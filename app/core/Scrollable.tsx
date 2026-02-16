import React, { forwardRef, memo, ReactNode } from 'react';
import {
  ScrollView,
  ScrollViewProps,
  StyleProp,
  ViewStyle,
  NativeSyntheticEvent,
  NativeScrollEvent
} from 'react-native';

interface ScrollableProps extends Omit<ScrollViewProps, 'style'> {
  children: ReactNode;
  horizontal?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<ViewStyle>;
  onScroll?: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
}

const Scrollable = forwardRef<ScrollView, ScrollableProps>(
  ({ children, horizontal, containerStyle, style, onScroll, ...rest }, ref) => {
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
);

export default memo(Scrollable);

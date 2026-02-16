import React, { forwardRef, memo, ReactNode } from 'react';
import {
  TouchableOpacity,
  TouchableOpacityProps,
  StyleProp,
  ViewStyle,
} from 'react-native';

export interface PressableProps extends TouchableOpacityProps {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  opacity?: number;
}

const Pressable = forwardRef<React.ElementRef<typeof TouchableOpacity>, PressableProps>(
  ({ children, onPress, style, opacity = 0.8, ...props }, ref) => (
    <TouchableOpacity
      ref={ref}
      activeOpacity={opacity}
      style={style}
      onPress={onPress}
      {...props}
    >
      {children}
    </TouchableOpacity>
  )
);

Pressable.displayName = 'Pressable';

export default memo(Pressable);

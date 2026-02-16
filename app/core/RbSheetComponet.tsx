import React, {
    forwardRef,
    memo,
    useState,
    ReactNode,
    ForwardRefRenderFunction,
} from 'react';
import { ViewStyle } from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import { hp, wp } from '@theme/spacing';
import { useUIStore } from '@store/UIStore';
import { darkTheme, lightTheme } from '@theme/colors';

interface RbSheetComponentProps {
    children?: ReactNode;
    height: number;
    bgColor?: string;
    wrapperColor?: string;
    containerStyle?: ViewStyle;
    onClose?: () => void;
}

export type RbSheetRef = React.ElementRef<typeof RBSheet>;

const RbSheetComponentBase: ForwardRefRenderFunction<
    RbSheetRef,
    RbSheetComponentProps
> = (
    { children, height, bgColor, wrapperColor, containerStyle, onClose },
    ref
) => {
        const { theme } = useUIStore();
        const currentTheme = theme === 'dark' ? darkTheme : lightTheme;
        const [isVisible, setIsVisible] = useState(false);

        return (
            <RBSheet
                ref={ref}
                closeOnDragDown={true}
                closeOnPressMask={true}
                onOpen={() => setIsVisible(true)}
                onClose={onClose ?? (() => setIsVisible(false))}
                height={height}
                draggable
                customStyles={{
                    wrapper: {
                        backgroundColor: wrapperColor ?? 'rgba(0,0,0,0.5)',
                    },
                    container: {
                        backgroundColor: bgColor ?? currentTheme.background,
                        borderTopLeftRadius: 20,
                        borderTopRightRadius: 20,
                        ...containerStyle,
                    },
                    draggableIcon: {
                        backgroundColor: currentTheme.border,
                        width: wp(24),
                        height: hp(0.35),
                    },
                }}
            >
                {children}
            </RBSheet>
        );
    };

export default memo(forwardRef(RbSheetComponentBase));

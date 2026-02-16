import React, {
    forwardRef,
    memo,
    useState,
    ReactNode,
    ForwardRefRenderFunction,
} from 'react';
import { ViewStyle } from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import { colors, hp, wp } from '@/theme';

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
                        backgroundColor: wrapperColor ?? colors.black_3,
                    },
                    container: {
                        backgroundColor: bgColor ?? colors.white,
                        borderTopLeftRadius: 20,
                        borderTopRightRadius: 20,
                        ...containerStyle,
                    },
                    draggableIcon: {
                        backgroundColor: '#B9C0C9',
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

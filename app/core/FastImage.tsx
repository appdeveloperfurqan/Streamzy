import React from "react";
import { Image, ImageProps, ImageStyle, StyleProp } from "react-native";

interface AppFastImageProps extends Omit<ImageProps, "style"> {
    style?: StyleProp<ImageStyle>;
}

const AppFastImage: React.FC<AppFastImageProps> = ({
    source,
    style,
    resizeMode = "cover",
    ...restProps
}) => {
    return (
        <Image
            source={source}
            style={style}
            resizeMode={resizeMode}
            {...restProps}
        />
    );
};

export default AppFastImage;

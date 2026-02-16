import React, { memo } from "react";
import { View } from "react-native";

interface SvgElementProps {
    name?: React.ComponentType<any>;
    color?: string;
}

/**
 * Placeholder for SvgElement as react-native-svg is missing from dependencies.
 * If react-native-svg is installed, this can be refactored to:
 * import { SvgProps } from "react-native-svg"
 * const SvgElement: React.FC<SvgElementProps> = ({ name: Tag, color, ...props }) => {
 *   return Tag ? <Tag color={color} {...props} /> : null
 * }
 */
const SvgElement: React.FC<SvgElementProps> = ({ name: Tag, color, ...props }) => {
    if (Tag) {
        return <Tag color={color} {...props} />;
    }
    return <View />;
};

export default memo(SvgElement);

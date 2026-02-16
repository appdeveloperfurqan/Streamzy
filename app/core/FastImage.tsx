// import React from "react"
// import FastImage, {
//   Source,
//   ResizeMode,
//   ImageStyle,
//   FastImageProps,
// } from "react-native-fast-image"
// import { StyleProp } from "react-native"

// interface AppFastImageProps extends Omit<FastImageProps, "source" | "style" | "resizeMode"> {
//   source: Source
//   style?: StyleProp<ImageStyle>
//   resizeMode?: ResizeMode
// }

// const AppFastImage: React.FC<AppFastImageProps> = ({
//   source,
//   style,
//   resizeMode = FastImage.resizeMode.cover,
//   ...restProps
// }) => {
//   return (
//     <FastImage
//       source={source}
//       style={style}
//       resizeMode={resizeMode}
//       {...restProps}
//     />
//   )
// }

// export default AppFastImage

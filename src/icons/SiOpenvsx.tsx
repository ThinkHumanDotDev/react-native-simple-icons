import * as React from "react";
import { Path, Svg } from "react-native-svg";
import type { IconProps } from "../types.js";

export const SiOpenvsxHex = "8B1FD6";
export const SiOpenvsxTitle = "OpenVSX";
export const SiOpenvsxSlug = "openvsx";

export function SiOpenvsx({
  size = 24,
  color = "black",
  title,
  ...props
}: IconProps): React.ReactElement {
  const resolvedColor = color === "default" ? `#${SiOpenvsxHex}` : color;

  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      accessibilityLabel={title ?? SiOpenvsxTitle}
      {...props}
    >
      <Path fill={resolvedColor} d="M3.12 0h8.86l4.421 7.667H7.56Zm3.892 8.685h8.86l-4.42 7.648h-8.86Zm9.976 0 4.42 7.648L16.988 24l-4.42-7.667Z" />
    </Svg>
  );
}

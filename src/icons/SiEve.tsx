import * as React from "react";
import { Path, Svg } from "react-native-svg";
import type { IconProps } from "../types.js";

export const SiEveHex = "000000";
export const SiEveTitle = "eve";
export const SiEveSlug = "eve";

export function SiEve({
  size = 24,
  color = "black",
  title,
  ...props
}: IconProps): React.ReactElement {
  const resolvedColor = color === "default" ? `#${SiEveHex}` : color;

  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      accessibilityLabel={title ?? SiEveTitle}
      {...props}
    >
      <Path fill={resolvedColor} d="M0 8.25v1.2h10.725v-1.2Zm16 0-6 7.5h1.6l5-6.3H24v-1.2ZM0 11.4v1.2h5.5v-1.2Zm18.5 0v1.2H24v-1.2ZM0 14.55v1.2h6.5v-1.2Zm17.5 0v1.2H24v-1.2Z" />
    </Svg>
  );
}

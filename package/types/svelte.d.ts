import type { Component } from "svelte";
import type { SVGAttributes } from "svelte/elements";

export interface IconProps extends SVGAttributes<SVGSVGElement> {
  /** Width and height. The default is 24. */
  size?: number | string;
  /** Never moves. Its state still sets its shape, so a copied icon shows the check. */
  still?: boolean;
}
export type Icon = Component<IconProps>;

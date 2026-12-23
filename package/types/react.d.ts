import type { ForwardRefExoticComponent, RefAttributes, SVGProps } from "react";

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "ref"> {
  /** Width and height. The default is 24. */
  size?: number | string;
  /** Never moves. Its state still sets its shape, so a copied icon shows the check. */
  still?: boolean;
}
export type Icon = ForwardRefExoticComponent<IconProps & RefAttributes<SVGSVGElement>>;

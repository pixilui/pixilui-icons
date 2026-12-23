import type { FunctionalComponent, SVGAttributes } from "vue";

export interface IconProps extends /* @vue-ignore */ SVGAttributes {
  /** Width and height. The default is 24. */
  size?: number | string;
  /** Never moves. Its state still sets its shape, so a copied icon shows the check. */
  still?: boolean;
}
export type Icon = FunctionalComponent<IconProps>;

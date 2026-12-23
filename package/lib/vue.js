import { h } from "vue";
import { inside } from "./markup.js";

export function icon(name, id, css, shapes) {
  const Icon = (props, { attrs }) => {
    const { class: className, ...rest } = attrs;
    const named = rest["aria-label"] != null || rest["aria-labelledby"] != null;
    return h("svg", {
      viewBox: "0 0 24 24",
      width: props.size,
      height: props.size,
      fill: "none",
      stroke: "currentColor",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": named ? undefined : "true",
      role: named ? "img" : undefined,
      ...rest,
      "data-pxi-still": props.still ? "" : undefined,
      class: ["pxi", "pxi-" + id, className],
      innerHTML: inside(css, shapes, props.still),
    });
  };
  Icon.displayName = name;
  Icon.inheritAttrs = false;
  Icon.props = { size: { type: [Number, String], default: 24 }, still: { type: Boolean, default: false } };
  return Icon;
}

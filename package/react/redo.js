/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-redo{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-redo *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-redo .g{animation:pxi-redo-g .7s}@keyframes pxi-redo-g{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:rotate(70deg) scale(.9)}65%{transform:rotate(-10deg)}}}.pxi-redo .g{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRedo = forwardRef(function IconRedo2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-redo", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
      "svg",
      {
        ref,
        viewBox: "0 0 24 24",
        width: size,
        height: size,
        fill: "none",
        stroke: "currentColor",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": named ? void 0 : true,
        role: named ? "img" : void 0,
        ...props,
        "data-pxi-still": still ? "" : void 0,
        className: className ? `pxi pxi-redo ${className}` : "pxi pxi-redo",
        children: /* @__PURE__ */ jsx("g", { className: "g", children: /* @__PURE__ */ jsx("path", { d: "M16.25 4L20.04 7.79A1 1 0 0 1 20.04 9.21L16.25 13M20.5 8.5H9.25A5.75 5.75 0 0 0 9.25 20H14.75" }) })
      }
    )
  ] });
});
export {
  IconRedo
};

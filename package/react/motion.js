/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-motion{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-motion *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-motion .k{animation:pxi-motion-spin .65s cubic-bezier(.3,1.35,.5,1)}@keyframes pxi-motion-spin{from{transform:rotate(-90deg) scale(.8)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-motion .a{animation:pxi-motion-a .65s}@keyframes pxi-motion-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateX(3px)}65%{transform:translateX(-.6px)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMotion = forwardRef(function IconMotion2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-motion", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsxs(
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
        className: className ? `pxi pxi-motion ${className}` : "pxi pxi-motion",
        children: [
          /* @__PURE__ */ jsx("path", { className: "k", d: "M7.86 4.84A1.5 1.5 0 0 1 10.14 4.84L15.42 11.03A1.5 1.5 0 0 1 15.42 12.97L10.14 19.16A1.5 1.5 0 0 1 7.86 19.16L2.58 12.97A1.5 1.5 0 0 1 2.58 11.03Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M14.75 4.25L20.84 10.99A1.5 1.5 0 0 1 20.84 13.01L14.75 19.75" })
        ]
      }
    )
  ] });
});
export {
  IconMotion
};

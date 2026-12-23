/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-clear{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-clear *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-clear .k{animation:pxi-clear-k .6s}@keyframes pxi-clear-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateX(-2.4px) scaleX(.94)}65%{transform:translateX(.5px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-clear .x{animation:pxi-clear-x .6s cubic-bezier(.3,1.35,.5,1)}@keyframes pxi-clear-x{from{transform:rotate(-90deg) scale(.3)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconClear = forwardRef(function IconClear2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-clear", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-clear ${className}` : "pxi pxi-clear",
        children: [
          /* @__PURE__ */ jsx("path", { className: "k", d: "M7.53 5.07A2.4 2.4 0 0 1 9.34 4.25L17.25 4.25A4.5 4.5 0 0 1 21.75 8.75L21.75 15.25A4.5 4.5 0 0 1 17.25 19.75L9.34 19.75A2.4 2.4 0 0 1 7.53 18.93L2.53 13.18A1.8 1.8 0 0 1 2.53 10.82Z" }),
          /* @__PURE__ */ jsx("g", { className: "x", children: /* @__PURE__ */ jsx("path", { d: "M11.5 9.25L17 14.75M17 9.25L11.5 14.75" }) })
        ]
      }
    )
  ] });
});
export {
  IconClear
};

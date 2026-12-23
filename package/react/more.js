/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-more{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-more *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-more .d{animation:pxi-more-d .5s calc(var(--i)*90ms)}@keyframes pxi-more-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateY(-3px) scale(1.25)}65%{transform:translateY(.6px)}}.pxi-more .d{transition:translate .35s cubic-bezier(.34,1.56,.64,1)}}[aria-expanded=true] .pxi-more .d{translate:calc((var(--i) - 1)*1.6px) 0}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMore = forwardRef(function IconMore2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-more", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-more ${className}` : "pxi pxi-more",
        children: [
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M4.25 12a1 1 0 1 1 2 0a1 1 0 1 1 -2 0ZM4.95 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM5.25 12L5.26 12" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M11 12a1 1 0 1 1 2 0a1 1 0 1 1 -2 0ZM11.7 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 12L12.01 12" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "2" }, d: "M17.75 12a1 1 0 1 1 2 0a1 1 0 1 1 -2 0ZM18.45 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM18.75 12L18.76 12" })
        ]
      }
    )
  ] });
});
export {
  IconMore
};

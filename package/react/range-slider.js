/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-range-slider{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-range-slider *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-range-slider .l{animation:pxi-range-slider-l 1.05s}@keyframes pxi-range-slider-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateX(-2.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-range-slider .r{animation:pxi-range-slider-r 1.05s}@keyframes pxi-range-slider-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(-1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateX(2.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-range-slider .m{animation:pxi-range-slider-m 1.05s}@keyframes pxi-range-slider-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(.6px) scale(.05,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:scale(1.95,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-range-slider .a{animation:pxi-range-slider-a 1.05s}@keyframes pxi-range-slider-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(2.2,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:scale(.1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-range-slider .b{animation:pxi-range-slider-b 1.05s}@keyframes pxi-range-slider-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(1.7,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:scale(.1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}}.pxi-range-slider .a{transform-box:view-box;transform-origin:1.75px 12px}.pxi-range-slider .b{transform-box:view-box;transform-origin:22.25px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRangeSlider = forwardRef(function IconRangeSlider2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-range-slider", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-range-slider ${className}` : "pxi pxi-range-slider",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M1.75 12H4.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M4.25 12a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M9.75 12H14.25" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M14.25 12a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M19.75 12H22.25" })
        ]
      }
    )
  ] });
});
export {
  IconRangeSlider
};

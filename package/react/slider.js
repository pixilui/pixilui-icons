/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-slider{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-slider *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-slider .k{animation:pxi-slider-k 1s}@keyframes pxi-slider-k{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(-8.6px) scale(.9)}34%{transform:translateX(-8.6px) scale(.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateX(3px) scale(1.08);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translateX(-.4px)}95%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-slider .a{animation:pxi-slider-a 1s}@keyframes pxi-slider-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(.05,1)}34%{transform:scale(.05,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:scale(1.34,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:scale(.96,1)}95%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-slider .b{animation:pxi-slider-b 1s}@keyframes pxi-slider-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(3.2,1)}34%{transform:scale(3.2,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:scale(.2,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:scale(1.1,1)}95%{transform:none}}}.pxi-slider .a{transform-box:view-box;transform-origin:2.5px 12px}.pxi-slider .b{transform-box:view-box;transform-origin:21.5px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSlider = forwardRef(function IconSlider2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-slider", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-slider ${className}` : "pxi pxi-slider",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.5 12H11.25" }),
          /* @__PURE__ */ jsx("path", { className: "k", d: "M11.25 12a3.25 3.25 0 1 1 6.5 0a3.25 3.25 0 1 1 -6.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M17.75 12H21.5" })
        ]
      }
    )
  ] });
});
export {
  IconSlider
};

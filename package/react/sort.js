/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-sort{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sort *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sort .a{animation:pxi-sort-fly .55s}@keyframes pxi-sort-fly{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translate(0px,7px);opacity:0}31%{transform:translate(0px,-5.95px);opacity:0;animation-timing-function:cubic-bezier(.34,1.56,.64,1)}to{transform:none;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sort .l{animation:pxi-sort-l .5s calc(var(--i)*70ms)}@keyframes pxi-sort-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:scaleX(.35)}65%{transform:scaleX(1.08)}}.pxi-sort .a{transition:rotate .45s cubic-bezier(.3,1.35,.5,1)}}.pxi-sort .l{transform-origin:0 50%}[data-state=asc] .pxi-sort .a{rotate:180deg}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSort = forwardRef(function IconSort2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-sort", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-sort ${className}` : "pxi pxi-sort",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "0" }, d: "M3 4.5L18 4.5" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "1" }, d: "M3 10.5L12.5 10.5" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "2" }, d: "M3 16.5L9 16.5" }),
          /* @__PURE__ */ jsx("g", { className: "a", children: /* @__PURE__ */ jsx("path", { d: "M17.5 9.75L17.5 20.5M14.25 17.5L16.86 20.11A0.9 0.9 0 0 0 18.14 20.11L20.75 17.5" }) })
        ]
      }
    )
  ] });
});
export {
  IconSort
};

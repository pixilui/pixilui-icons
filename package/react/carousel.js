/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-carousel{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-carousel *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-carousel .m{animation:pxi-carousel-m .85s}@keyframes pxi-carousel-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateX(-8.4px) scale(.2,.7);opacity:0}35%{transform:translateX(8.4px) scale(.2,.7);opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{opacity:1}72%{transform:translateX(-.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-carousel .l{animation:pxi-carousel-l .85s}@keyframes pxi-carousel-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateX(-1.8px) scale(1,.6);opacity:0}21%,30%{transform:translateX(4px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{opacity:1}66%{transform:translateX(-.5px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-carousel .r{animation:pxi-carousel-r .85s}@keyframes pxi-carousel-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateX(-4px);opacity:0}31%,40%{transform:translateX(1.8px) scale(1,.6);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{opacity:1}74%{transform:translateX(-.3px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-carousel .d{animation:pxi-carousel-d .43s calc(var(--i)*170ms)}@keyframes pxi-carousel-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}45%{transform:scale(1.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCarousel = forwardRef(function IconCarousel2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-carousel", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-carousel ${className}` : "pxi pxi-carousel",
        children: [
          /* @__PURE__ */ jsx("path", { className: "m", d: "M6.75 6.5A3 3 0 0 1 9.75 3.5L14.25 3.5A3 3 0 0 1 17.25 6.5L17.25 13.5A3 3 0 0 1 14.25 16.5L9.75 16.5A3 3 0 0 1 6.75 13.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M2.5 5.75V14.25" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M21.5 5.75V14.25" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M8.45 20.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM8.75 20.5L8.76 20.5" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M11.7 20.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 20.5L12.01 20.5" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "2" }, d: "M14.95 20.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM15.25 20.5L15.26 20.5" })
        ]
      }
    )
  ] });
});
export {
  IconCarousel
};

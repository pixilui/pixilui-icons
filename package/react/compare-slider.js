/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-compare-slider{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-compare-slider *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-compare-slider .d{animation:pxi-compare-slider-d 1.2s}@keyframes pxi-compare-slider-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(7.4px)}34%{transform:translateX(7.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateX(-3.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-compare-slider .s{animation:pxi-compare-slider-s 1.2s}@keyframes pxi-compare-slider-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{opacity:1}20%{transform:scale(.2);opacity:0}40%{transform:rotate(-90deg) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}66%{transform:rotate(8deg) scale(1.18)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-compare-slider .k{animation:pxi-compare-slider-k 1.2s}@keyframes pxi-compare-slider-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:scale(.86)}62%{transform:scale(.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:scale(1.06)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-compare-slider .f{animation:pxi-compare-slider-f 1.2s}@keyframes pxi-compare-slider-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:rotate(2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(-2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}.pxi-compare-slider .k{transform-box:view-box;transform-origin:10px 12px}.pxi-compare-slider .s{transform-box:view-box;transform-origin:17px 8.9px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCompareSlider = forwardRef(function IconCompareSlider2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-compare-slider", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-compare-slider ${className}` : "pxi pxi-compare-slider",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.25 8.25A4.5 4.5 0 0 1 6.75 3.75L17.25 3.75A4.5 4.5 0 0 1 21.75 8.25L21.75 15.75A4.5 4.5 0 0 1 17.25 20.25L6.75 20.25A4.5 4.5 0 0 1 2.25 15.75Z" }),
          /* @__PURE__ */ jsxs("g", { className: "d", children: [
            /* @__PURE__ */ jsx("path", { d: "M10 1.75V9M10 15V22.25" }),
            /* @__PURE__ */ jsx("path", { className: "k", d: "M7 12a3 3 0 1 1 6 0a3 3 0 1 1 -6 0Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M17 6.3Q17.52 8.38 19.6 8.9Q17.52 9.42 17 11.5Q16.48 9.42 14.4 8.9Q16.48 8.38 17 6.3Z" })
        ]
      }
    )
  ] });
});
export {
  IconCompareSlider
};

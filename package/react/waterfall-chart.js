/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-waterfall-chart{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-waterfall-chart *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-waterfall-chart .b{animation:pxi-waterfall-chart-b .56s calc(var(--i)*130ms)}@keyframes pxi-waterfall-chart-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(-3px);opacity:0}17%,20%{transform:translate(-5px,-7px) rotate(-30deg);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{opacity:1}58%{transform:translate(.4px,1px) rotate(3deg) scale(1.05,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}100%{transform:translate(0,0) rotate(0deg) scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-waterfall-chart .l{animation:pxi-waterfall-chart-l 1.05s}@keyframes pxi-waterfall-chart-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{opacity:0}62%{opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{opacity:1}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconWaterfallChart = forwardRef(function IconWaterfallChart2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-waterfall-chart", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-waterfall-chart ${className}` : "pxi pxi-waterfall-chart",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "0" }, d: "M3 4.55A1.3 1.3 0 0 1 4.3 3.25L5.9 3.25A1.3 1.3 0 0 1 7.2 4.55L7.2 8.95A1.3 1.3 0 0 1 5.9 10.25L4.3 10.25A1.3 1.3 0 0 1 3 8.95Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "1" }, d: "M9.9 8.8A1.3 1.3 0 0 1 11.2 7.5L12.8 7.5A1.3 1.3 0 0 1 14.1 8.8L14.1 13.2A1.3 1.3 0 0 1 12.8 14.5L11.2 14.5A1.3 1.3 0 0 1 9.9 13.2Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "2" }, d: "M16.8 13.3A1.3 1.3 0 0 1 18.1 12L19.7 12A1.3 1.3 0 0 1 21 13.3L21 19.45A1.3 1.3 0 0 1 19.7 20.75L18.1 20.75A1.3 1.3 0 0 1 16.8 19.45Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M7.2 5H9.9M14.1 9.5H16.8" })
        ]
      }
    )
  ] });
});
export {
  IconWaterfallChart
};

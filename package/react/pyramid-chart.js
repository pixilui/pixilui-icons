/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-pyramid-chart{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-pyramid-chart *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pyramid-chart .a{animation:pxi-pyramid-chart-a 1.05s}@keyframes pxi-pyramid-chart-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translate(4px,-.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateX(-3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:translateX(1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pyramid-chart .b{animation:pxi-pyramid-chart-b 1.05s}@keyframes pxi-pyramid-chart-b{0%,4%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(-3.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateX(2.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translateX(-1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pyramid-chart .c{animation:pxi-pyramid-chart-c 1.05s}@keyframes pxi-pyramid-chart-c{0%,8%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translateX(2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translateX(-1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:translateX(.5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}}.pxi-pyramid-chart .c{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPyramidChart = forwardRef(function IconPyramidChart2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-pyramid-chart", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-pyramid-chart ${className}` : "pxi pxi-pyramid-chart",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M10.96 4.19A1.2 1.2 0 0 1 13.04 4.19L14.53 6.75A1 1 0 0 1 13.66 8.25L10.34 8.25A1 1 0 0 1 9.47 6.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M7.24 10.7A0.9 0.9 0 0 1 8.02 10.25L15.98 10.25A0.9 0.9 0 0 1 16.76 10.7L18.12 13.05A0.9 0.9 0 0 1 17.34 14.4L6.66 14.4A0.9 0.9 0 0 1 5.88 13.05Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M3.72 16.93A1 1 0 0 1 4.6 16.4L19.4 16.4A1 1 0 0 1 20.28 16.93L21.62 19.43A1 1 0 0 1 20.73 20.9L3.27 20.9A1 1 0 0 1 2.38 19.43Z" })
        ]
      }
    )
  ] });
});
export {
  IconPyramidChart
};

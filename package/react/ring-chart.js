/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ring-chart{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ring-chart *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ring-chart .a{animation:pxi-ring-chart-a .95s}@keyframes pxi-ring-chart-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(366deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:rotate(358deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ring-chart .b{animation:pxi-ring-chart-b .95s}@keyframes pxi-ring-chart-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(367deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:rotate(358deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ring-chart .c{animation:pxi-ring-chart-c .95s}@keyframes pxi-ring-chart-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(368deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}92%{transform:rotate(359deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ring-chart .o{animation:pxi-ring-chart-o .95s}@keyframes pxi-ring-chart-o{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:scale(.7)}56%{transform:scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:scale(1.1)}94%{transform:none}}}.pxi-ring-chart .a{transform-box:view-box;transform-origin:12px 12px}.pxi-ring-chart .b{transform-box:view-box;transform-origin:12px 12px}.pxi-ring-chart .c{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRingChart = forwardRef(function IconRingChart2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ring-chart", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ring-chart ${className}` : "pxi pxi-ring-chart",
        children: [
          /* @__PURE__ */ jsx("g", { className: "a", children: /* @__PURE__ */ jsx("path", { d: "M13.48 3.63A8.5 8.5 0 0 1 16.88 18.96" }) }),
          /* @__PURE__ */ jsx("g", { className: "b", children: /* @__PURE__ */ jsx("path", { d: "M14.2 20.21A8.5 8.5 0 0 1 3.79 14.2" }) }),
          /* @__PURE__ */ jsx("g", { className: "c", children: /* @__PURE__ */ jsx("path", { d: "M3.53 11.26A8.5 8.5 0 0 1 10.52 3.63" }) }),
          /* @__PURE__ */ jsx("path", { className: "o", d: "M8.75 12a3.25 3.25 0 1 1 6.5 0a3.25 3.25 0 1 1 -6.5 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconRingChart
};

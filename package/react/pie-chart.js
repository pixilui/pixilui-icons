/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-pie-chart{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-pie-chart *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pie-chart .s{animation:pxi-pie-chart-s .85s}@keyframes pxi-pie-chart-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translate(1.9px,-1.9px) rotate(8deg)}42%{transform:translate(1.9px,-1.9px) rotate(8deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:translate(-.9px,.9px) rotate(0deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translate(.2px,-.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pie-chart .p{animation:pxi-pie-chart-p .85s}@keyframes pxi-pie-chart-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:rotate(-6deg)}44%{transform:rotate(-6deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:translate(-.7px,.7px) rotate(1deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:none}}}.pxi-pie-chart .p{transform-box:view-box;transform-origin:11px 13px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPieChart = forwardRef(function IconPieChart2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-pie-chart", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-pie-chart ${className}` : "pxi pxi-pie-chart",
        children: [
          /* @__PURE__ */ jsx("path", { className: "p", d: "M19.5 13A8.5 8.5 0 1 1 11 4.5L11 13H19.5" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M14.5 2.75A6.75 6.75 0 0 1 21.25 9.5H15.5A1 1 0 0 1 14.5 8.5Z" })
        ]
      }
    )
  ] });
});
export {
  IconPieChart
};

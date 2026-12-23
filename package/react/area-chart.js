/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-area-chart{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-area-chart *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-area-chart .l{animation:pxi-area-chart-l .85s}@keyframes pxi-area-chart-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1,.12)}32%{transform:scale(1,.12);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1,1.12)}78%{transform:scale(1,.97)}}}.pxi-area-chart .l{transform-box:view-box;transform-origin:13px 16.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAreaChart = forwardRef(function IconAreaChart2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-area-chart", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-area-chart ${className}` : "pxi pxi-area-chart",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M3.25 3L3.25 16.75A4 4 0 0 0 7.25 20.75L21 20.75" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M8.25 16.75A1 1 0 0 1 7.25 15.75L7.25 13.28A0.8 0.8 0 0 1 7.43 12.78L10.6 8.81A1 1 0 0 1 12.04 8.67L14.05 10.4A1 1 0 0 0 15.4 10.35L18.63 7.12A0.8 0.8 0 0 1 20 7.68L20 15.75A1 1 0 0 1 19 16.75Z" })
        ]
      }
    )
  ] });
});
export {
  IconAreaChart
};

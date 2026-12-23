/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-usage-trend{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-usage-trend *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-usage-trend .l{animation:pxi-rdraw .4s cubic-bezier(.23,1,.32,1) both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-usage-trend .a{animation:pxi-usage-trend-fly .6s}@keyframes pxi-usage-trend-fly{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translate(4px,-4px);opacity:0}31%{transform:translate(-3px,3px);opacity:0;animation-timing-function:cubic-bezier(.34,1.56,.64,1)}to{transform:none;opacity:1}}@keyframes pxi-rdraw{0%{stroke-dashoffset:-1;opacity:0}1%{opacity:1}}}.pxi-usage-trend .l{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconUsageTrend = forwardRef(function IconUsageTrend2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-usage-trend", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-usage-trend ${className}` : "pxi pxi-usage-trend",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M6.75 15L9.72 11.82A0.8 0.8 0 0 1 10.83 11.77L12.3 13.07A0.8 0.8 0 0 0 13.43 13L16.75 9.25" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M13 9L16.1 9A0.9 0.9 0 0 1 17 9.9L17 13" })
        ]
      }
    )
  ] });
});
export {
  IconUsageTrend
};

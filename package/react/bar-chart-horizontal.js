/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-bar-chart-horizontal{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bar-chart-horizontal *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bar-chart-horizontal .b{animation:pxi-bar-chart-horizontal-b .64s calc(var(--i)*110ms)}@keyframes pxi-bar-chart-horizontal-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:scale(.02,1)}26%{transform:scale(.02,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1.18,1)}84%{transform:scale(.97,1)}100%{transform:scale(1)}}}.pxi-bar-chart-horizontal .b{transform-box:view-box;transform-origin:7.5px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBarChartHorizontal = forwardRef(function IconBarChartHorizontal2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-bar-chart-horizontal", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-bar-chart-horizontal ${className}` : "pxi pxi-bar-chart-horizontal",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M3 3L3 17.5A3.5 3.5 0 0 0 6.5 21L21 21" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "0" }, d: "M7.5 6.25H18.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "1" }, d: "M7.5 11H14" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "2" }, d: "M7.5 15.75H20" })
        ]
      }
    )
  ] });
});
export {
  IconBarChartHorizontal
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-bubble-chart{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bubble-chart *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bubble-chart .b{animation:pxi-bubble-chart-b .64s calc(var(--i)*100ms)}@keyframes pxi-bubble-chart-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateY(2px) scale(.1)}28%{transform:translateY(3px) scale(.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(-.5px) scale(1.28)}82%{transform:scale(.94)}100%{transform:translateY(0) scale(1)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBubbleChart = forwardRef(function IconBubbleChart2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-bubble-chart", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-bubble-chart ${className}` : "pxi pxi-bubble-chart",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M3 3L3 17.5A3.5 3.5 0 0 0 6.5 21L21 21" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "0" }, d: "M6.9 14a2.6 2.6 0 1 1 5.2 0a2.6 2.6 0 1 1 -5.2 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "2" }, d: "M12.75 7.5a3.75 3.75 0 1 1 7.5 0a3.75 3.75 0 1 1 -7.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "1" }, d: "M15.9 15.5a1.6 1.6 0 1 1 3.2 0a1.6 1.6 0 1 1 -3.2 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "3" }, d: "M6.5 6.5a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1 -3 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconBubbleChart
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-chart{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-chart *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chart .b{animation:pxi-chart-up .45s cubic-bezier(.34,1.56,.64,1) calc(var(--i)*90ms) both}@keyframes pxi-chart-up{from{transform:scaleY(0)}}}.pxi-chart .b{transform-origin:50% 100%}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconChart = forwardRef(function IconChart2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-chart", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-chart ${className}` : "pxi pxi-chart",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "0" }, d: "M8 16.75L8 11" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "1" }, d: "M12 16.75L12 7.25" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "2" }, d: "M16 16.75L16 13.25" })
        ]
      }
    )
  ] });
});
export {
  IconChart
};

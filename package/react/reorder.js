/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-reorder{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-reorder *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-reorder .d{animation:pxi-reorder-d .45s calc(var(--i)*50ms)}@keyframes pxi-reorder-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:scale(1.7)}65%{transform:scale(.85)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-reorder .g{animation:pxi-reorder-g .6s}@keyframes pxi-reorder-g{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateY(-2px)}65%{transform:translateY(.4px)}}.pxi-reorder .g{transition:translate .3s cubic-bezier(.34,1.56,.64,1),rotate .3s cubic-bezier(.34,1.56,.64,1)}}[data-state=dragging] .pxi-reorder .g{translate:0 -1.5px;rotate:6deg}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconReorder = forwardRef(function IconReorder2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-reorder", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-reorder ${className}` : "pxi pxi-reorder",
        children: /* @__PURE__ */ jsxs("g", { className: "g", children: [
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M8 5.5a1 1 0 1 1 2 0a1 1 0 1 1 -2 0ZM8.7 5.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9 5.5L9.01 5.5" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M14 5.5a1 1 0 1 1 2 0a1 1 0 1 1 -2 0ZM14.7 5.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM15 5.5L15.01 5.5" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "2" }, d: "M8 12a1 1 0 1 1 2 0a1 1 0 1 1 -2 0ZM8.7 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9 12L9.01 12" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "3" }, d: "M14 12a1 1 0 1 1 2 0a1 1 0 1 1 -2 0ZM14.7 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM15 12L15.01 12" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "4" }, d: "M8 18.5a1 1 0 1 1 2 0a1 1 0 1 1 -2 0ZM8.7 18.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9 18.5L9.01 18.5" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "5" }, d: "M14 18.5a1 1 0 1 1 2 0a1 1 0 1 1 -2 0ZM14.7 18.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM15 18.5L15.01 18.5" })
        ] })
      }
    )
  ] });
});
export {
  IconReorder
};

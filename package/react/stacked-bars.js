/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-stacked-bars{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-stacked-bars *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stacked-bars .t{animation:pxi-stacked-bars-t .64s calc(var(--i)*110ms)}@keyframes pxi-stacked-bars-t{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(-3px);opacity:0}17%,20%{transform:translateY(-8px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{opacity:1}52%{transform:translateY(1px) scale(1.06,.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translateY(-.4px)}100%{transform:translateY(0) scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stacked-bars .b{animation:pxi-stacked-bars-b .64s calc(var(--i)*110ms)}@keyframes pxi-stacked-bars-b{0%,48%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1.05,.86)}100%{transform:scale(1)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconStackedBars = forwardRef(function IconStackedBars2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-stacked-bars", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-stacked-bars ${className}` : "pxi pxi-stacked-bars",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "0" }, d: "M3 17.1A1.5 1.5 0 0 1 4.5 15.6L6 15.6A1.5 1.5 0 0 1 7.5 17.1L7.5 19.5A1.5 1.5 0 0 1 6 21L4.5 21A1.5 1.5 0 0 1 3 19.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "0" }, d: "M3 10.9A1.4 1.4 0 0 1 4.4 9.5L6.1 9.5A1.4 1.4 0 0 1 7.5 10.9L7.5 12.6A1.4 1.4 0 0 1 6.1 14L4.4 14A1.4 1.4 0 0 1 3 12.6Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "1" }, d: "M9.75 13.5A1.5 1.5 0 0 1 11.25 12L12.75 12A1.5 1.5 0 0 1 14.25 13.5L14.25 19.5A1.5 1.5 0 0 1 12.75 21L11.25 21A1.5 1.5 0 0 1 9.75 19.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "1" }, d: "M9.75 4.4A1.4 1.4 0 0 1 11.15 3L12.85 3A1.4 1.4 0 0 1 14.25 4.4L14.25 9A1.4 1.4 0 0 1 12.85 10.4L11.15 10.4A1.4 1.4 0 0 1 9.75 9Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "2" }, d: "M16.5 15.5A1.5 1.5 0 0 1 18 14L19.5 14A1.5 1.5 0 0 1 21 15.5L21 19.5A1.5 1.5 0 0 1 19.5 21L18 21A1.5 1.5 0 0 1 16.5 19.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "2" }, d: "M16.5 7.9A1.4 1.4 0 0 1 17.9 6.5L19.6 6.5A1.4 1.4 0 0 1 21 7.9L21 11A1.4 1.4 0 0 1 19.6 12.4L17.9 12.4A1.4 1.4 0 0 1 16.5 11Z" })
        ]
      }
    )
  ] });
});
export {
  IconStackedBars
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-calendar{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-calendar *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-calendar .r{animation:pxi-calendar-r .5s calc(var(--i)*60ms)}@keyframes pxi-calendar-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateY(-2px)}65%{transform:translateY(.5px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-calendar .d{animation:pxi-calendar-d .4s cubic-bezier(.34,1.56,.64,1) calc(var(--i)*60ms + 120ms) both}@keyframes pxi-calendar-d{from{transform:scale(0)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCalendar = forwardRef(function IconCalendar2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-calendar", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-calendar ${className}` : "pxi pxi-calendar",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M3 9.25A5 5 0 0 1 8 4.25L16 4.25A5 5 0 0 1 21 9.25L21 16.5A5 5 0 0 1 16 21.5L8 21.5A5 5 0 0 1 3 16.5ZM3 10H21" }),
          /* @__PURE__ */ jsx("path", { className: "r", style: { "--i": "0" }, d: "M7.75 2.25L7.75 6" }),
          /* @__PURE__ */ jsx("path", { className: "r", style: { "--i": "1" }, d: "M16.25 2.25L16.25 6" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M7.45 13.9a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7.75 13.9L7.76 13.9" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M11.7 13.9a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 13.9L12.01 13.9" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "2" }, d: "M15.95 13.9a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM16.25 13.9L16.26 13.9" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "3" }, d: "M7.45 17.6a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7.75 17.6L7.76 17.6" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "4" }, d: "M11.7 17.6a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 17.6L12.01 17.6" })
        ]
      }
    )
  ] });
});
export {
  IconCalendar
};

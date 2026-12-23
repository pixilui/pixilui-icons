/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-reset-time{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-reset-time *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is([data-state=shown],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-reset-time .h{animation:pxi-reset-time-h .75s cubic-bezier(.23,1,.32,1)}@keyframes pxi-reset-time-h{from{transform:rotate(-1turn)}}:is([data-state=shown],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-reset-time .o{animation:pxi-reset-time-o .65s}@keyframes pxi-reset-time-o{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:rotate(-40deg)}65%{transform:rotate(6deg)}}:is([data-state=shown],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-reset-time .d{animation:pxi-pop0 .3s cubic-bezier(.34,1.56,.64,1) calc(var(--i)*70ms + 150ms) both}@keyframes pxi-pop0{from{transform:scale(0)}}}.pxi-reset-time .h,.pxi-reset-time .o{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconResetTime = forwardRef(function IconResetTime2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-reset-time", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-reset-time ${className}` : "pxi pxi-reset-time",
        children: [
          /* @__PURE__ */ jsx("g", { className: "o", children: /* @__PURE__ */ jsx("path", { d: "M3.31 8.84A9.25 9.25 0 1 1 12 21.25M2.9 4.4L3.23 8.05A0.8 0.8 0 0 0 4.1 8.78L7.75 8.45" }) }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M12 6.75V12L15.5 14.1" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M2.89 13.61A9.25 9.25 0 0 1 2.76 12.32" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M4.16 16.9A9.25 9.25 0 0 1 3.55 15.76" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "2" }, d: "M6.56 19.48A9.25 9.25 0 0 1 5.57 18.65" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "3" }, d: "M9.76 20.98A9.25 9.25 0 0 1 8.53 20.58" })
        ]
      }
    )
  ] });
});
export {
  IconResetTime
};

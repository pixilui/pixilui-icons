/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-date-picker{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-date-picker *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-date-picker .r{animation:pxi-date-picker-r 1.2s}@keyframes pxi-date-picker-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}10%{transform:scale(.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(-10px,-5px) scale(1)}36%{transform:translate(-10px,-5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translate(-5px,5px)}58%{transform:translate(-5px,5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:translate(.6px,-.4px) scale(1.1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-date-picker .m{animation:pxi-date-picker-m 1.2s}@keyframes pxi-date-picker-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(.4,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:scale(1.12,1)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-date-picker .h{animation:pxi-date-picker-h 1.2s}@keyframes pxi-date-picker-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(1.06,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:scale(.98,1)}68%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDatePicker = forwardRef(function IconDatePicker2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-date-picker", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-date-picker ${className}` : "pxi pxi-date-picker",
        children: [
          /* @__PURE__ */ jsx("path", { className: "h", d: "M5.5 2.35L3.88 3.97A0.4 0.4 0 0 0 3.88 4.53L5.5 6.15M18.5 2.35L20.12 3.97A0.4 0.4 0 0 1 20.12 4.53L18.5 6.15" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M9 4.25H15" }),
          /* @__PURE__ */ jsx("path", { d: "M4.2 11a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM4.5 11L4.51 11M9.2 11a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9.5 11L9.51 11M14.2 11a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM14.5 11L14.51 11M19.2 11a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM19.5 11L19.51 11M4.2 16a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM4.5 16L4.51 16M9.2 16a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9.5 16L9.51 16M14.2 16a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM14.5 16L14.51 16M19.2 16a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM19.5 16L19.51 16M4.2 21a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM4.5 21L4.51 21M9.2 21a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9.5 21L9.51 21M14.2 21a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM14.5 21L14.51 21" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M11.9 16a2.6 2.6 0 1 1 5.2 0a2.6 2.6 0 1 1 -5.2 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconDatePicker
};

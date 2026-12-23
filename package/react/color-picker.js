/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-color-picker{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-color-picker *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-color-picker .k{animation:pxi-color-picker-k .9s}@keyframes pxi-color-picker-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translate(1px,-1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translate(-1.1px,1.1px)}54%{transform:translate(-1.1px,1.1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translate(.7px,-.7px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-color-picker .u{animation:pxi-color-picker-u .9s}@keyframes pxi-color-picker-u{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:scale(.82);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.08)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-color-picker .d{animation:pxi-color-picker-d .9s}@keyframes pxi-color-picker-d{0%,36%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translate(1px,-1px) scale(0)}66%{transform:scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:scale(2.2)}100%{transform:scale(1)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconColorPicker = forwardRef(function IconColorPicker2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-color-picker", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-color-picker ${className}` : "pxi pxi-color-picker",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "k", children: [
            /* @__PURE__ */ jsx("path", { className: "u", d: "M16.67 4.36A2.1 2.1 0 0 1 19.64 4.36L19.64 4.36A2.1 2.1 0 0 1 19.64 7.33L17.94 9.03A2.1 2.1 0 0 1 14.97 9.03L14.97 9.03A2.1 2.1 0 0 1 14.97 6.06Z" }),
            /* @__PURE__ */ jsx("path", { d: "M11.96 6.02L17.98 12.04" }),
            /* @__PURE__ */ jsx("path", { d: "M13.48 7.55L7.12 13.91L6.06 17.94L10.09 16.88L16.45 10.52" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M3.95 20.6a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM4.25 20.6L4.26 20.6" })
        ]
      }
    )
  ] });
});
export {
  IconColorPicker
};

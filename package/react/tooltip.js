/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-tooltip{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-tooltip *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tooltip .t{animation:pxi-tooltip-t .9s}@keyframes pxi-tooltip-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(1.4px) scale(.62)}28%{transform:translateY(1.4px) scale(.62);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(-1.4px) scale(1.06,1.08);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translateY(.4px) scale(.99)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tooltip .l{animation:pxi-tooltip-l .9s}@keyframes pxi-tooltip-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translate(1.4px,1.4px) scale(.3,1)}34%{transform:translate(1.4px,1.4px) scale(.3,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(-1.2px) scale(1.05,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:translateY(.3px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tooltip .d{animation:pxi-tooltip-d .9s}@keyframes pxi-tooltip-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(1.6)}28%{transform:scale(1.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateY(1px) scale(.7)}70%{transform:none}}}.pxi-tooltip .t{transform-box:view-box;transform-origin:12px 18px}.pxi-tooltip .l{transform-box:view-box;transform-origin:7.25px 8.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTooltip = forwardRef(function IconTooltip2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-tooltip", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-tooltip ${className}` : "pxi pxi-tooltip",
        children: [
          /* @__PURE__ */ jsx("path", { className: "t", d: "M2.75 7A4 4 0 0 1 6.75 3L17.25 3A4 4 0 0 1 21.25 7L21.25 11.38A3.12 3.12 0 0 1 18.12 14.5L15.37 14.5A0.8 0.8 0 0 0 14.76 14.78L12.68 17.2A0.9 0.9 0 0 1 11.32 17.2L9.24 14.78A0.8 0.8 0 0 0 8.63 14.5L5.88 14.5A3.12 3.12 0 0 1 2.75 11.38Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M7.25 8.75H16.75" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M11.7 21.6a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 21.6L12.01 21.6" })
        ]
      }
    )
  ] });
});
export {
  IconTooltip
};

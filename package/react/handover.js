/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-handover{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-handover *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-handover .r{animation:pxi-handover-r 1s}@keyframes pxi-handover-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(-24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(376deg)}86%{transform:rotate(358deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-handover .h{animation:pxi-handover-h 1s}@keyframes pxi-handover-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(.7px)}48%{transform:translateY(.7px);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(-1.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}76%{transform:translateY(.3px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-handover .u{animation:pxi-handover-u 1s}@keyframes pxi-handover-u{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(.94)}50%{transform:scale(.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:scale(1.08)}88%{transform:none}}}.pxi-handover .r{transform-box:view-box;transform-origin:12px 12px}.pxi-handover .u{transform-box:view-box;transform-origin:12px 16px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHandover = forwardRef(function IconHandover2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-handover", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-handover ${className}` : "pxi pxi-handover",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "r", children: [
            /* @__PURE__ */ jsx("path", { d: "M17.62 5.3A8.75 8.75 0 0 1 9.01 20.22" }),
            /* @__PURE__ */ jsx("path", { d: "M6.38 18.7A8.75 8.75 0 0 1 14.99 3.78" }),
            /* @__PURE__ */ jsx("path", { d: "M10.79 22.76L9.42 20.82A0.7 0.7 0 0 1 9.62 19.83L11.61 18.53" }),
            /* @__PURE__ */ jsx("path", { d: "M13.21 1.24L14.58 3.18A0.7 0.7 0 0 1 14.38 4.17L12.39 5.47" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M9.65 9.1a2.35 2.35 0 1 1 4.7 0a2.35 2.35 0 1 1 -4.7 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "u", d: "M7.9 16.2C7.9 14.6 9.6 13.7 12 13.7C14.4 13.7 16.1 14.6 16.1 16.2" })
        ]
      }
    )
  ] });
});
export {
  IconHandover
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-machine-learning{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-machine-learning *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-machine-learning .s{animation:pxi-machine-learning-s 1.1s}@keyframes pxi-machine-learning-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(-30deg) scale(.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(175deg) scale(1.06);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:rotate(148deg)}95%{transform:rotate(154.29deg)}100%{transform:rotate(154.29deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-machine-learning .h{animation:pxi-machine-learning-h 1.1s}@keyframes pxi-machine-learning-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(-2deg)}92%{transform:none}}}.pxi-machine-learning .s{transform-box:view-box;transform-origin:10.9px 10.4px}.pxi-machine-learning .h{transform-box:view-box;transform-origin:11px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMachineLearning = forwardRef(function IconMachineLearning2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-machine-learning", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-machine-learning ${className}` : "pxi pxi-machine-learning",
        children: /* @__PURE__ */ jsxs("g", { className: "h", children: [
          /* @__PURE__ */ jsx("path", { d: "M8.25 21.5V18.4C5.2 17 3 14 3 10.5A8 8 0 0 1 11 2.5C15.3 2.5 18.7 5.7 19 9.9L20.75 13A.95 .95 0 0 1 19.95 14.4H18.75V16A2.75 2.75 0 0 1 16 18.75H14.5V21.5" }),
          /* @__PURE__ */ jsxs("g", { className: "s", children: [
            /* @__PURE__ */ jsx("path", { d: "M9.69 7.48A0.6 0.6 0 0 0 10.03 6.96L10.04 6.65A0.69 0.69 0 0 1 10.73 5.98L11.07 5.98A0.69 0.69 0 0 1 11.76 6.65L11.77 6.96A0.6 0.6 0 0 0 12.11 7.48L12.43 7.64A0.6 0.6 0 0 0 13.05 7.57L13.29 7.39A0.69 0.69 0 0 1 14.25 7.51L14.46 7.78A0.69 0.69 0 0 1 14.37 8.74L14.13 8.93A0.6 0.6 0 0 0 13.94 9.53L14.01 9.87A0.6 0.6 0 0 0 14.45 10.32L14.75 10.39A0.69 0.69 0 0 1 15.25 11.22L15.17 11.55A0.69 0.69 0 0 1 14.36 12.07L14.06 12.01A0.6 0.6 0 0 0 13.48 12.23L13.26 12.5A0.6 0.6 0 0 0 13.18 13.12L13.3 13.4A0.69 0.69 0 0 1 12.97 14.31L12.66 14.46A0.69 0.69 0 0 1 11.75 14.15L11.61 13.88A0.6 0.6 0 0 0 11.08 13.55L10.72 13.55A0.6 0.6 0 0 0 10.19 13.88L10.05 14.15A0.69 0.69 0 0 1 9.14 14.46L8.83 14.31A0.69 0.69 0 0 1 8.5 13.4L8.62 13.12A0.6 0.6 0 0 0 8.54 12.5L8.32 12.23A0.6 0.6 0 0 0 7.74 12.01L7.44 12.07A0.69 0.69 0 0 1 6.63 11.55L6.55 11.22A0.69 0.69 0 0 1 7.05 10.39L7.35 10.32A0.6 0.6 0 0 0 7.79 9.87L7.86 9.53A0.6 0.6 0 0 0 7.67 8.93L7.43 8.74A0.69 0.69 0 0 1 7.34 7.78L7.55 7.51A0.69 0.69 0 0 1 8.51 7.39L8.75 7.57A0.6 0.6 0 0 0 9.37 7.64Z" }),
            /* @__PURE__ */ jsx("path", { d: "M10.6 10.4a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM10.9 10.4L10.91 10.4" })
          ] })
        ] })
      }
    )
  ] });
});
export {
  IconMachineLearning
};

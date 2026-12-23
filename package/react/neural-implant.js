/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-neural-implant{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-neural-implant *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-neural-implant .c{animation:pxi-neural-implant-c .95s}@keyframes pxi-neural-implant-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(5px,-5px) rotate(24deg) scale(1.1)}32%{transform:translate(5px,-5px) rotate(24deg) scale(1.1);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translateY(.4px) scale(.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:scale(1.1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-neural-implant .h{animation:pxi-neural-implant-h .95s}@keyframes pxi-neural-implant-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:rotate(-6deg)}32%{transform:rotate(-6deg)}44%{transform:rotate(-6deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(.6px) rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(-1.5deg)}92%{transform:none}}}.pxi-neural-implant .c{transform-box:view-box;transform-origin:10.9px 10.4px}.pxi-neural-implant .h{transform-box:view-box;transform-origin:11px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconNeuralImplant = forwardRef(function IconNeuralImplant2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-neural-implant", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-neural-implant ${className}` : "pxi pxi-neural-implant",
        children: [
          /* @__PURE__ */ jsx("g", { className: "h", children: /* @__PURE__ */ jsx("path", { d: "M8.25 21.5V18.4C5.2 17 3 14 3 10.5A8 8 0 0 1 11 2.5C15.3 2.5 18.7 5.7 19 9.9L20.75 13A.95 .95 0 0 1 19.95 14.4H18.75V16A2.75 2.75 0 0 1 16 18.75H14.5V21.5" }) }),
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M8.15 9.15A1.5 1.5 0 0 1 9.65 7.65L12.15 7.65A1.5 1.5 0 0 1 13.65 9.15L13.65 11.65A1.5 1.5 0 0 1 12.15 13.15L9.65 13.15A1.5 1.5 0 0 1 8.15 11.65Z" }),
            /* @__PURE__ */ jsx("path", { d: "M10.9 7.65V5.75M10.9 15.05V13.15M8.15 10.4H6.25M15.55 10.4H13.65" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconNeuralImplant
};

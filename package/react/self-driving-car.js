/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-self-driving-car{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-self-driving-car *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-self-driving-car .c{animation:pxi-self-driving-car-c 1.1s}@keyframes pxi-self-driving-car-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(-1.6px) rotate(-2.5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateX(1.6px) rotate(2.5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateX(-.5px) rotate(-1deg)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-self-driving-car .u{animation:pxi-self-driving-car-u 1.1s}@keyframes pxi-self-driving-car-u{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{transform:scale(.6);opacity:0}14%{transform:translateY(3px) scale(.5);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{opacity:1}38%{transform:translateY(-.6px) scale(1.1)}48%{transform:scale(1);opacity:1;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(.6);opacity:0}57%{transform:translateY(3px) scale(.5);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{opacity:1}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-self-driving-car .v{animation:pxi-self-driving-car-v 1.1s}@keyframes pxi-self-driving-car-v{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{transform:scale(.8);opacity:0}22%{transform:translateY(4px) scale(.5);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{opacity:1}44%{transform:translateY(-.4px) scale(1.05)}52%{transform:scale(1);opacity:1;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(.8);opacity:0}64%{transform:translateY(4px) scale(.5);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{opacity:1}92%{transform:none}}}.pxi-self-driving-car .c{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSelfDrivingCar = forwardRef(function IconSelfDrivingCar2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-self-driving-car", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-self-driving-car ${className}` : "pxi pxi-self-driving-car",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M4.6 14.25L6.1 10.5A2.5 2.5 0 0 1 8.4 9H15.6A2.5 2.5 0 0 1 17.9 10.5L19.4 14.25" }),
            /* @__PURE__ */ jsx("path", { d: "M2.75 16.5A2.25 2.25 0 0 1 5 14.25L19 14.25A2.25 2.25 0 0 1 21.25 16.5L21.25 17.25A2.25 2.25 0 0 1 19 19.5L5 19.5A2.25 2.25 0 0 1 2.75 17.25Z" }),
            /* @__PURE__ */ jsx("path", { d: "M5.25 19.5V21.5M18.75 19.5V21.5" }),
            /* @__PURE__ */ jsx("path", { d: "M6.1 16.9a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6.4 16.9L6.41 16.9M17.3 16.9a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM17.6 16.9L17.61 16.9" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "u", d: "M9.4 5.75A4.1 4.1 0 0 1 14.6 5.75" }),
          /* @__PURE__ */ jsx("path", { className: "v", d: "M6.75 3.1A8.4 8.4 0 0 1 17.25 3.1" })
        ]
      }
    )
  ] });
});
export {
  IconSelfDrivingCar
};

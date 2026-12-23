/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-stepper{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-stepper *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stepper .a{animation:pxi-stepper-a 1s}@keyframes pxi-stepper-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:scale(.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:scale(1.15)}48%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stepper .l{animation:pxi-stepper-l 1s}@keyframes pxi-stepper-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}8%{stroke-dashoffset:-1;opacity:1}8.1%,24%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}25%{opacity:1}40%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stepper .b{animation:pxi-stepper-b 1s}@keyframes pxi-stepper-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:scale(.75)}32%{transform:scale(.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(1.15)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stepper .d{animation:pxi-stepper-d 1s}@keyframes pxi-stepper-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateX(-7.25px)}26%{transform:translateX(-7.25px);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateX(.6px) scale(1.2)}64%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stepper .m{animation:pxi-stepper-m 1s}@keyframes pxi-stepper-m{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}8%{stroke-dashoffset:-1;opacity:1}8.1%,46%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}47%{opacity:1}60%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stepper .c{animation:pxi-stepper-c 1s}@keyframes pxi-stepper-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:scale(.75)}54%{transform:scale(.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(1.15)}92%{transform:none}}}.pxi-stepper [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconStepper = forwardRef(function IconStepper2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-stepper", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-stepper ${className}` : "pxi pxi-stepper",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2 12a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M7.5 12H9.25" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M9.25 12a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "m", pathLength: "1", d: "M14.75 12H16.5" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M16.5 12a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M11.7 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 12L12.01 12" })
        ]
      }
    )
  ] });
});
export {
  IconStepper
};

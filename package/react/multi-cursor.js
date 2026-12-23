/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-multi-cursor{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-multi-cursor *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-multi-cursor .a{animation:pxi-multi-cursor-a 1.1s}@keyframes pxi-multi-cursor-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(0.05,1)}30%{transform:scale(0.05,1);animation-timing-function:steps(1)}38%{transform:scale(0.37,1);animation-timing-function:steps(1)}47%{transform:scale(0.68,1);animation-timing-function:steps(1)}56%{transform:scale(1)}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-multi-cursor .b{animation:pxi-multi-cursor-b 1.1s}@keyframes pxi-multi-cursor-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(0.5,1)}30%{transform:scale(0.5,1);animation-timing-function:steps(1)}38%{transform:scale(0.67,1);animation-timing-function:steps(1)}47%{transform:scale(0.83,1);animation-timing-function:steps(1)}56%{transform:scale(1)}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-multi-cursor .c{animation:pxi-multi-cursor-c 1.1s}@keyframes pxi-multi-cursor-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(0.25,1)}30%{transform:scale(0.25,1);animation-timing-function:steps(1)}38%{transform:scale(0.50,1);animation-timing-function:steps(1)}47%{transform:scale(0.75,1);animation-timing-function:steps(1)}56%{transform:scale(1)}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-multi-cursor .x{animation:pxi-multi-cursor-x 1.1s}@keyframes pxi-multi-cursor-x{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(-6.9px)}30%{transform:translateX(-6.9px);animation-timing-function:steps(1)}38%{transform:translateX(-4.60px);animation-timing-function:steps(1)}47%{transform:translateX(-2.30px);animation-timing-function:steps(1)}56%{transform:translateX(0)}66%{opacity:1;animation-timing-function:steps(1)}72%{opacity:0;animation-timing-function:steps(1)}82%{opacity:1}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-multi-cursor .y{animation:pxi-multi-cursor-y 1.1s}@keyframes pxi-multi-cursor-y{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(-7.4px)}30%{transform:translateX(-7.4px);animation-timing-function:steps(1)}38%{transform:translateX(-4.93px);animation-timing-function:steps(1)}47%{transform:translateX(-2.47px);animation-timing-function:steps(1)}56%{transform:translateX(0)}66%{opacity:1;animation-timing-function:steps(1)}72%{opacity:0;animation-timing-function:steps(1)}82%{opacity:1}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-multi-cursor .z{animation:pxi-multi-cursor-z 1.1s}@keyframes pxi-multi-cursor-z{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(-7.3px)}30%{transform:translateX(-7.3px);animation-timing-function:steps(1)}38%{transform:translateX(-4.87px);animation-timing-function:steps(1)}47%{transform:translateX(-2.43px);animation-timing-function:steps(1)}56%{transform:translateX(0)}66%{opacity:1;animation-timing-function:steps(1)}72%{opacity:0;animation-timing-function:steps(1)}82%{opacity:1}100%{transform:none}}}.pxi-multi-cursor .a{transform-box:view-box;transform-origin:2.75px 5px}.pxi-multi-cursor .b{transform-box:view-box;transform-origin:2.75px 12px}.pxi-multi-cursor .c{transform-box:view-box;transform-origin:2.75px 19px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMultiCursor = forwardRef(function IconMultiCursor2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-multi-cursor", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-multi-cursor ${className}` : "pxi pxi-multi-cursor",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.75 5H10" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.75 12H17.5" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M2.75 19H12.5" }),
          /* @__PURE__ */ jsx("path", { className: "x", d: "M13.5 2.5V7.5" }),
          /* @__PURE__ */ jsx("path", { className: "y", d: "M21 9.5V14.5" }),
          /* @__PURE__ */ jsx("path", { className: "z", d: "M16 16.5V21.5" })
        ]
      }
    )
  ] });
});
export {
  IconMultiCursor
};

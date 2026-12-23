/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-pinch{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-pinch *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pinch .a{animation:pxi-pinch-a 1.1s}@keyframes pxi-pinch-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(3.2px,-3.2px) scale(.9)}38%{transform:translate(3.2px,-3.2px) scale(.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translate(-1px,1px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pinch .b{animation:pxi-pinch-b 1.1s}@keyframes pxi-pinch-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(-3.2px,3.2px) scale(.9)}38%{transform:translate(-3.2px,3.2px) scale(.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translate(1px,-1px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pinch .c{animation:pxi-pinch-c 1.1s}@keyframes pxi-pinch-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(2px,-2px) scale(.1)}40%{transform:translate(2px,-2px) scale(.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:scale(1.15)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pinch .d{animation:pxi-pinch-d 1.1s}@keyframes pxi-pinch-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(-2px,2px) scale(.1)}40%{transform:translate(-2px,2px) scale(.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:scale(1.15)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pinch .e{animation:pxi-pinch-e 1.1s}@keyframes pxi-pinch-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(1.8px,1.8px)}38%{transform:translate(1.8px,1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translate(-.8px,-.8px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pinch .g{animation:pxi-pinch-g 1.1s}@keyframes pxi-pinch-g{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(-1.8px,-1.8px)}38%{transform:translate(-1.8px,-1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translate(.8px,.8px)}86%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPinch = forwardRef(function IconPinch2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-pinch", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-pinch ${className}` : "pxi pxi-pinch",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.5 18.25a3.25 3.25 0 1 1 6.5 0a3.25 3.25 0 1 1 -6.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M15 5.75a3.25 3.25 0 1 1 6.5 0a3.25 3.25 0 1 1 -6.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M8.9 15.1L11 13" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M15.1 8.9L13 11" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M3 11.25V9A6 6 0 0 1 9 3H11.25" }),
          /* @__PURE__ */ jsx("path", { className: "g", d: "M21 12.75V15A6 6 0 0 1 15 21H12.75" })
        ]
      }
    )
  ] });
});
export {
  IconPinch
};

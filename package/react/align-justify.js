/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-align-justify{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-align-justify *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-justify .a{animation:pxi-align-justify-a .8s}@keyframes pxi-align-justify-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(.8,1)}34%{transform:scale(.8,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(1.05,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-justify .b{animation:pxi-align-justify-b .8s}@keyframes pxi-align-justify-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(-2px) scale(.5,1)}38%{transform:translateX(-2px) scale(.5,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1.05,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-justify .c{animation:pxi-align-justify-c .8s}@keyframes pxi-align-justify-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(1.5px) scale(.68,1)}42%{transform:translateX(1.5px) scale(.68,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1.05,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-justify .d{animation:pxi-align-justify-d .8s}@keyframes pxi-align-justify-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(-1px) scale(.4,1)}46%{transform:translateX(-1px) scale(.4,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:scale(1.05,1)}90%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAlignJustify = forwardRef(function IconAlignJustify2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-align-justify", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-align-justify ${className}` : "pxi pxi-align-justify",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3 4.5L21 4.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M3 9.5L21 9.5" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M3 14.5L21 14.5" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M3 19.5L21 19.5" })
        ]
      }
    )
  ] });
});
export {
  IconAlignJustify
};

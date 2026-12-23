/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-arrow-right{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-arrow-right *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-right .a{animation:pxi-arrow-right-a .75s}@keyframes pxi-arrow-right-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(-1.6px,0) scale(0.88,1.06);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translate(10.4px,0) scale(1.12,0.9);opacity:0}43%{transform:translate(-10.4px,0) scale(1.1,0.9);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{opacity:1}70%{transform:translate(1.1px,0) scale(1.03,1)}88%{transform:translate(-0.15px,0)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconArrowRight = forwardRef(function IconArrowRight2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-arrow-right", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-arrow-right ${className}` : "pxi pxi-arrow-right",
        children: /* @__PURE__ */ jsx("path", { className: "a", d: "M3.75 12L20 12M13.75 5.5L19.54 11.29A1 1 0 0 1 19.54 12.71L13.75 18.5" })
      }
    )
  ] });
});
export {
  IconArrowRight
};

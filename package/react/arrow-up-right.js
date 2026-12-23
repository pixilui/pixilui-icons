/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-arrow-up-right{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-arrow-up-right *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-up-right .a{animation:pxi-arrow-up-right-a .75s}@keyframes pxi-arrow-up-right-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(-1.28px,1.28px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translate(6.4px,-6.4px);opacity:0}43%{transform:translate(-6.4px,6.4px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{opacity:1}70%{transform:translate(0.88px,-0.88px)}88%{transform:translate(-0.12px,0.12px)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconArrowUpRight = forwardRef(function IconArrowUpRight2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-arrow-up-right", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-arrow-up-right ${className}` : "pxi pxi-arrow-up-right",
        children: /* @__PURE__ */ jsx("path", { className: "a", d: "M5.75 18.25L18 6M8.75 5.75L17.05 5.75A1.2 1.2 0 0 1 18.25 6.95L18.25 15.25" })
      }
    )
  ] });
});
export {
  IconArrowUpRight
};

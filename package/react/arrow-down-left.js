/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-arrow-down-left{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-arrow-down-left *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-down-left .a{animation:pxi-arrow-down-left-a .75s}@keyframes pxi-arrow-down-left-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(1.28px,-1.28px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translate(-6.4px,6.4px);opacity:0}43%{transform:translate(6.4px,-6.4px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{opacity:1}70%{transform:translate(-0.88px,0.88px)}88%{transform:translate(0.12px,-0.12px)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconArrowDownLeft = forwardRef(function IconArrowDownLeft2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-arrow-down-left", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-arrow-down-left ${className}` : "pxi pxi-arrow-down-left",
        children: /* @__PURE__ */ jsx("path", { className: "a", d: "M18.25 5.75L6 18M15.25 18.25L6.95 18.25A1.2 1.2 0 0 1 5.75 17.05L5.75 8.75" })
      }
    )
  ] });
});
export {
  IconArrowDownLeft
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-arrow-up-left{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-arrow-up-left *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-up-left .a{animation:pxi-arrow-up-left-a .8s}@keyframes pxi-arrow-up-left-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(2.6px,2.6px) scale(.92);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translate(-8px,-8px);opacity:0}41%{transform:translate(9px,9px) scale(.6);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{opacity:1}68%{transform:translate(-1.8px,-1.8px) scale(1.05)}86%{transform:translate(0.3px,0.3px)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconArrowUpLeft = forwardRef(function IconArrowUpLeft2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-arrow-up-left", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-arrow-up-left ${className}` : "pxi pxi-arrow-up-left",
        children: /* @__PURE__ */ jsx("path", { className: "a", d: "M18.25 18.25L6 6M15.25 5.75L6.95 5.75A1.2 1.2 0 0 0 5.75 6.95L5.75 15.25" })
      }
    )
  ] });
});
export {
  IconArrowUpLeft
};

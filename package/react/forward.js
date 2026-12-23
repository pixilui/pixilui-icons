/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-forward{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-forward *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-forward .r{animation:pxi-forward-fly .5s}@keyframes pxi-forward-fly{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translate(7px,0px);opacity:0}31%{transform:translate(-5.95px,0px);opacity:0;animation-timing-function:cubic-bezier(.34,1.56,.64,1)}to{transform:none;opacity:1}}.pxi-forward .r{transition:rotate .4s cubic-bezier(.3,1.35,.5,1)}}[aria-expanded=true] .pxi-forward .r{rotate:90deg}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconForward = forwardRef(function IconForward2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-forward", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-forward ${className}` : "pxi pxi-forward",
        children: /* @__PURE__ */ jsx("path", { className: "r", d: "M9 6L14.08 11.08A1.3 1.3 0 0 1 14.08 12.92L9 18" })
      }
    )
  ] });
});
export {
  IconForward
};

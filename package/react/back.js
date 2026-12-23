/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-back{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-back *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-back .r{animation:pxi-back-fly .5s}@keyframes pxi-back-fly{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translate(-7px,0px);opacity:0}31%{transform:translate(5.95px,0px);opacity:0;animation-timing-function:cubic-bezier(.34,1.56,.64,1)}to{transform:none;opacity:1}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBack = forwardRef(function IconBack2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-back", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-back ${className}` : "pxi pxi-back",
        children: /* @__PURE__ */ jsx("path", { className: "r", d: "M15 6L9.92 11.08A1.3 1.3 0 0 0 9.92 12.92L15 18" })
      }
    )
  ] });
});
export {
  IconBack
};

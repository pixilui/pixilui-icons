/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-minus{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-minus *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-minus .l{animation:pxi-minus-l .7s}@keyframes pxi-minus-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:scale(.06,1)}36%{transform:scale(.06,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.14,1)}82%{transform:scale(.98,1)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMinus = forwardRef(function IconMinus2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-minus", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-minus ${className}` : "pxi pxi-minus",
        children: /* @__PURE__ */ jsx("path", { className: "l", d: "M4.25 12H19.75" })
      }
    )
  ] });
});
export {
  IconMinus
};

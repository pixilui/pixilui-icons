/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-activation-function{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-activation-function *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-activation-function .c{animation:pxi-activation-function-c 1.05s}@keyframes pxi-activation-function-c{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,24%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}25%{opacity:1}68%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-activation-function .x{animation:pxi-activation-function-x 1.05s}@keyframes pxi-activation-function-x{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:scale(1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}}.pxi-activation-function [pathLength]{stroke-dasharray:1}.pxi-activation-function .x{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconActivationFunction = forwardRef(function IconActivationFunction2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-activation-function", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-activation-function ${className}` : "pxi pxi-activation-function",
        children: [
          /* @__PURE__ */ jsx("path", { className: "x", d: "M12 2.5V21.5M2.5 12H21.5" }),
          /* @__PURE__ */ jsx("path", { className: "c", pathLength: "1", d: "M3 18.75H7C11 18.75 13 5.25 17 5.25H21" })
        ]
      }
    )
  ] });
});
export {
  IconActivationFunction
};

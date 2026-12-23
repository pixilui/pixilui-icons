/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-gradient-descent{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-gradient-descent *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gradient-descent .b{animation:pxi-gradient-descent-b 1.3s}@keyframes pxi-gradient-descent-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translate(5.6px,-6.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translate(0,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translate(-4.3px,-4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}62%{transform:translate(0,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translate(2.4px,-1.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}86%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}93%{transform:translateX(-.8px)}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gradient-descent .v{animation:pxi-gradient-descent-v 1.3s}@keyframes pxi-gradient-descent-v{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(3.5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(1.4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-gradient-descent .v{transform-box:view-box;transform-origin:12px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGradientDescent = forwardRef(function IconGradientDescent2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-gradient-descent", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-gradient-descent ${className}` : "pxi pxi-gradient-descent",
        children: [
          /* @__PURE__ */ jsx("path", { className: "v", d: "M2.75 4.25C4 13.5 7.4 20 12 20C16.6 20 20 13.5 21.25 4.25" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M9.65 15.75a2.35 2.35 0 1 1 4.7 0a2.35 2.35 0 1 1 -4.7 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconGradientDescent
};

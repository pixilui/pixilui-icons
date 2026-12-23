/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-sign-out{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sign-out *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sign-out .a{animation:pxi-sign-out-fly .55s}@keyframes pxi-sign-out-fly{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translate(6px,0px);opacity:0}31%{transform:translate(-5.1px,0px);opacity:0;animation-timing-function:cubic-bezier(.34,1.56,.64,1)}to{transform:none;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sign-out .d{animation:pxi-sign-out-d .6s}@keyframes pxi-sign-out-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:scaleX(.55)}65%{transform:scaleX(1.06)}}}.pxi-sign-out .d{transform-origin:0 50%}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSignOut = forwardRef(function IconSignOut2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-sign-out", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-sign-out ${className}` : "pxi pxi-sign-out",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M15.5 7.25L15.5 6.75A4 4 0 0 0 11.5 2.75L7 2.75A4 4 0 0 0 3 6.75L3 17.25A4 4 0 0 0 7 21.25L11.5 21.25A4 4 0 0 0 15.5 17.25L15.5 16.75" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M3.9 3.9L8.26 6.47A1.5 1.5 0 0 1 9 7.76L9 17A1.5 1.5 0 0 1 8.07 18.38L3.9 20.1" }),
          /* @__PURE__ */ jsx("g", { className: "a", children: /* @__PURE__ */ jsx("path", { d: "M13 12L21 12M18 8.75L20.61 11.36A0.9 0.9 0 0 1 20.61 12.64L18 15.25" }) })
        ]
      }
    )
  ] });
});
export {
  IconSignOut
};

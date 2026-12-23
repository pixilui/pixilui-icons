/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-sign-in{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sign-in *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sign-in .a{animation:pxi-sign-in-a .8s}@keyframes pxi-sign-in-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateX(-1.2px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateX(5.5px) scale(.5,.8);opacity:0}41%{transform:translateX(-6px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{opacity:1}70%{transform:translateX(1px)}88%{transform:translateX(-.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sign-in .d{animation:pxi-sign-in-d .8s}@keyframes pxi-sign-in-d{0%,28%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translateX(.9px)}62%{transform:none}}}.pxi-sign-in .a{transform-box:view-box;transform-origin:14.75px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSignIn = forwardRef(function IconSignIn2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-sign-in", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-sign-in ${className}` : "pxi pxi-sign-in",
        children: [
          /* @__PURE__ */ jsx("path", { className: "d", d: "M8.5 7.25L8.5 7A4.25 4.25 0 0 1 12.75 2.75L16.75 2.75A4.25 4.25 0 0 1 21 7L21 17A4.25 4.25 0 0 1 16.75 21.25L12.75 21.25A4.25 4.25 0 0 1 8.5 17L8.5 16.75" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.75 12L14.5 12M11.25 8.5L14.11 11.36A0.9 0.9 0 0 1 14.11 12.64L11.25 15.5" })
        ]
      }
    )
  ] });
});
export {
  IconSignIn
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-align-center{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-align-center *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-center .a{animation:pxi-align-center-a .9s}@keyframes pxi-align-center-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translateX(-.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-center .b{animation:pxi-align-center-b .9s}@keyframes pxi-align-center-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(-3.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translateX(2.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateX(-1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translateX(.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-center .c{animation:pxi-align-center-c .9s}@keyframes pxi-align-center-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(1.7px);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translateX(-1.5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateX(.7px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translateX(-.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-center .d{animation:pxi-align-center-d .9s}@keyframes pxi-align-center-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(-4.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translateX(3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateX(-1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translateX(.4px)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAlignCenter = forwardRef(function IconAlignCenter2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-align-center", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-align-center ${className}` : "pxi pxi-align-center",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3 4.5L21 4.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M6.5 9.5L17.5 9.5" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M4.75 14.5L19.25 14.5" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M8 19.5L16 19.5" })
        ]
      }
    )
  ] });
});
export {
  IconAlignCenter
};

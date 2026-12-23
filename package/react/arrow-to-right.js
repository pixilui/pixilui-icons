/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-arrow-to-right{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-arrow-to-right *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-to-right .a{animation:pxi-arrow-to-right-a .9s}@keyframes pxi-arrow-to-right-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translate(-4px,0);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translate(1.8px,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translate(-2.6px,-0px);animation-timing-function:cubic-bezier(.55,0,1,.45)}66%{transform:translate(0.9px,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:translate(-0.3px,-0px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-to-right .l{animation:pxi-arrow-to-right-l .9s}@keyframes pxi-arrow-to-right-l{0%,32%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translate(2px,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translate(-0.4px,-0px)}62%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translate(1px,0)}90%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconArrowToRight = forwardRef(function IconArrowToRight2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-arrow-to-right", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-arrow-to-right ${className}` : "pxi pxi-arrow-to-right",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M20.75 5L20.75 19" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3.25 12L16.25 12M11.25 6.75L15.86 11.36A0.9 0.9 0 0 1 15.86 12.64L11.25 17.25" })
        ]
      }
    )
  ] });
});
export {
  IconArrowToRight
};

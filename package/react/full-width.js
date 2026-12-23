/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-full-width{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-full-width *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-full-width .b{animation:pxi-full-width-b 1s}@keyframes pxi-full-width-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.7,1)}28%{transform:scale(.7,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1.26,1)}62%{transform:scale(1.26,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-full-width .l{animation:pxi-full-width-l 1s}@keyframes pxi-full-width-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateX(2.4px)}28%{transform:translateX(2.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateX(-1.4px)}62%{transform:translateX(-1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-full-width .r{animation:pxi-full-width-r 1s}@keyframes pxi-full-width-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateX(-2.4px)}28%{transform:translateX(-2.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateX(1.4px)}62%{transform:translateX(1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFullWidth = forwardRef(function IconFullWidth2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-full-width", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-full-width ${className}` : "pxi pxi-full-width",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M7.25 8.5A3 3 0 0 1 10.25 5.5L13.75 5.5A3 3 0 0 1 16.75 8.5L16.75 15.5A3 3 0 0 1 13.75 18.5L10.25 18.5A3 3 0 0 1 7.25 15.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M4.2 9.7L2.18 11.72A0.4 0.4 0 0 0 2.18 12.28L4.2 14.3" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M19.8 9.7L21.82 11.72A0.4 0.4 0 0 1 21.82 12.28L19.8 14.3" })
        ]
      }
    )
  ] });
});
export {
  IconFullWidth
};

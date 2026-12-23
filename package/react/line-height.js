/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-line-height{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-line-height *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-line-height .a{animation:pxi-line-height-a .9s}@keyframes pxi-line-height-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(5px)}32%{transform:translateY(5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(-1.6px)}74%{transform:translateY(.3px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-line-height .b{animation:pxi-line-height-b .9s}@keyframes pxi-line-height-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(-5px)}32%{transform:translateY(-5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(1.6px)}74%{transform:translateY(-.3px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-line-height .u{animation:pxi-line-height-u .9s}@keyframes pxi-line-height-u{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(5px)}32%{transform:translateY(5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(-1.6px)}74%{transform:translateY(.3px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-line-height .d{animation:pxi-line-height-d .9s}@keyframes pxi-line-height-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(-5px)}32%{transform:translateY(-5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(1.6px)}74%{transform:translateY(-.3px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-line-height .m{animation:pxi-line-height-m .9s}@keyframes pxi-line-height-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1,.35)}32%{transform:scale(1,.35);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1,1.2)}76%{transform:none}}}.pxi-line-height .m{transform-box:view-box;transform-origin:5.5px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconLineHeight = forwardRef(function IconLineHeight2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-line-height", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-line-height ${className}` : "pxi pxi-line-height",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M11.5 5L21 5" }),
          /* @__PURE__ */ jsx("path", { d: "M11.5 12L21 12" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M11.5 19L21 19" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M5.5 4V20" }),
          /* @__PURE__ */ jsx("path", { className: "u", d: "M2.75 6.25L5.01 3.99A0.7 0.7 0 0 1 5.99 3.99L8.25 6.25" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M2.75 17.75L5.01 20.01A0.7 0.7 0 0 0 5.99 20.01L8.25 17.75" })
        ]
      }
    )
  ] });
});
export {
  IconLineHeight
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-tokenizer{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-tokenizer *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tokenizer .a{animation:pxi-tokenizer-a .95s}@keyframes pxi-tokenizer-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(3px)}36%{transform:translateX(3px);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:translateX(-1.2px) rotate(-7deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateX(.3px) rotate(2deg)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tokenizer .b{animation:pxi-tokenizer-b .95s}@keyframes pxi-tokenizer-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(0) scale(1.4,1)}36%{transform:scale(1.4,1);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateY(-3.8px) scale(.92,1.05);animation-timing-function:cubic-bezier(.55,0,1,.45)}66%{transform:translateY(.8px) scale(1.1,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tokenizer .c{animation:pxi-tokenizer-c .95s}@keyframes pxi-tokenizer-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(-2.6px)}36%{transform:translateX(-2.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:translateX(1.2px) rotate(7deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateX(-.3px) rotate(-2deg)}84%{transform:none}}}.pxi-tokenizer .a{transform-box:view-box;transform-origin:5.75px 17px}.pxi-tokenizer .c{transform-box:view-box;transform-origin:19.4px 17px}.pxi-tokenizer .b{transform-box:view-box;transform-origin:13.1px 17px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTokenizer = forwardRef(function IconTokenizer2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-tokenizer", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-tokenizer ${className}` : "pxi pxi-tokenizer",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M1.75 9.4A2.4 2.4 0 0 1 4.15 7L7.35 7A2.4 2.4 0 0 1 9.75 9.4L9.75 14.6A2.4 2.4 0 0 1 7.35 17L4.15 17A2.4 2.4 0 0 1 1.75 14.6Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M11.25 8.6A1.6 1.6 0 0 1 12.85 7L13.4 7A1.6 1.6 0 0 1 15 8.6L15 15.4A1.6 1.6 0 0 1 13.4 17L12.85 17A1.6 1.6 0 0 1 11.25 15.4Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M16.5 9.2A2.2 2.2 0 0 1 18.7 7L20.05 7A2.2 2.2 0 0 1 22.25 9.2L22.25 14.8A2.2 2.2 0 0 1 20.05 17L18.7 17A2.2 2.2 0 0 1 16.5 14.8Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M4.5 12H7" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M19.4 11.99V12.01" })
        ]
      }
    )
  ] });
});
export {
  IconTokenizer
};

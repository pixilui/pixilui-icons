/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-calculator{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-calculator *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-calculator .k{animation:pxi-calculator-k .36s calc(var(--i)*95ms)}@keyframes pxi-calculator-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:scale(1.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:scale(.9)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-calculator .s{animation:pxi-calculator-s .9s}@keyframes pxi-calculator-s{0%,70%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:scale(1.08,1.15)}96%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCalculator = forwardRef(function IconCalculator2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-calculator", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-calculator ${className}` : "pxi pxi-calculator",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M4.25 6.5A4.25 4.25 0 0 1 8.5 2.25L15.5 2.25A4.25 4.25 0 0 1 19.75 6.5L19.75 17.5A4.25 4.25 0 0 1 15.5 21.75L8.5 21.75A4.25 4.25 0 0 1 4.25 17.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M7.75 7.05A1.3 1.3 0 0 1 9.05 5.75L14.95 5.75A1.3 1.3 0 0 1 16.25 7.05L16.25 7.95A1.3 1.3 0 0 1 14.95 9.25L9.05 9.25A1.3 1.3 0 0 1 7.75 7.95Z" }),
          /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "1" }, d: "M8.1 13.1a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM8.4 13.1L8.41 13.1" }),
          /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "4" }, d: "M11.7 13.1a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 13.1L12.01 13.1" }),
          /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "2" }, d: "M15.3 13.1a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM15.6 13.1L15.61 13.1" }),
          /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "3" }, d: "M8.1 17.4a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM8.4 17.4L8.41 17.4" }),
          /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "0" }, d: "M11.7 17.4a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 17.4L12.01 17.4" }),
          /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "5" }, d: "M15.3 17.4a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM15.6 17.4L15.61 17.4" })
        ]
      }
    )
  ] });
});
export {
  IconCalculator
};

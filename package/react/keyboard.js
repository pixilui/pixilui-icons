/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-keyboard{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-keyboard *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-keyboard .k{animation:pxi-keyboard-k .42s calc(var(--i)*80ms)}@keyframes pxi-keyboard-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translateY(1.6px) scale(1.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateY(-1px)}100%{transform:translateY(0)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-keyboard .s{animation:pxi-keyboard-s .95s}@keyframes pxi-keyboard-s{0%,64%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateY(1.4px) scale(.8,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:translateY(-.3px) scale(1.05,1)}98%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-keyboard .f{animation:pxi-keyboard-f .95s}@keyframes pxi-keyboard-f{0%{animation-timing-function:ease-in-out}12%{transform:translateY(.7px);animation-timing-function:ease-in-out}24%{transform:none;animation-timing-function:ease-in-out}36%{transform:translateY(.7px);animation-timing-function:ease-in-out}48%{transform:none}64%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateY(1.2px)}90%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconKeyboard = forwardRef(function IconKeyboard2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-keyboard", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-keyboard ${className}` : "pxi pxi-keyboard",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M1.75 9A4 4 0 0 1 5.75 5L18.25 5A4 4 0 0 1 22.25 9L22.25 15A4 4 0 0 1 18.25 19L5.75 19A4 4 0 0 1 1.75 15Z" }),
          /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "0" }, d: "M5.7 9.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6 9.25L6.01 9.25" }),
          /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "2" }, d: "M9.7 9.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM10 9.25L10.01 9.25" }),
          /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "1" }, d: "M13.7 9.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM14 9.25L14.01 9.25" }),
          /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "3" }, d: "M17.7 9.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM18 9.25L18.01 9.25" }),
          /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "4" }, d: "M7.7 12.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM8 12.25L8.01 12.25" }),
          /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "2" }, d: "M11.7 12.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 12.25L12.01 12.25" }),
          /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "5" }, d: "M15.7 12.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM16 12.25L16.01 12.25" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M8.5 15.5H15.5" })
        ]
      }
    )
  ] });
});
export {
  IconKeyboard
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-qr-code{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-qr-code *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-qr-code .q{animation:pxi-qr-code-q .56s calc(var(--i)*70ms)}@keyframes pxi-qr-code-q{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:rotate(90deg) scale(0)}40%{transform:rotate(90deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:rotate(0deg) scale(1.15)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-qr-code .a{animation:pxi-qr-code-a .85s}@keyframes pxi-qr-code-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translate(-.8px,-.8px)}40%{transform:translate(-.8px,-.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translate(.5px,.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-qr-code .b{animation:pxi-qr-code-b .85s}@keyframes pxi-qr-code-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translate(.8px,-.8px)}40%{transform:translate(.8px,-.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translate(-.5px,.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-qr-code .c{animation:pxi-qr-code-c .85s}@keyframes pxi-qr-code-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translate(-.8px,.8px)}40%{transform:translate(-.8px,.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translate(.5px,-.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconQrCode = forwardRef(function IconQrCode2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-qr-code", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-qr-code ${className}` : "pxi pxi-qr-code",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3 5.2A2.2 2.2 0 0 1 5.2 3L7.8 3A2.2 2.2 0 0 1 10 5.2L10 7.8A2.2 2.2 0 0 1 7.8 10L5.2 10A2.2 2.2 0 0 1 3 7.8Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M14 5.2A2.2 2.2 0 0 1 16.2 3L18.8 3A2.2 2.2 0 0 1 21 5.2L21 7.8A2.2 2.2 0 0 1 18.8 10L16.2 10A2.2 2.2 0 0 1 14 7.8Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M3 16.2A2.2 2.2 0 0 1 5.2 14L7.8 14A2.2 2.2 0 0 1 10 16.2L10 18.8A2.2 2.2 0 0 1 7.8 21L5.2 21A2.2 2.2 0 0 1 3 18.8Z" }),
          /* @__PURE__ */ jsx("path", { className: "q", style: { "--i": "2" }, d: "M14 14L14 16.5" }),
          /* @__PURE__ */ jsx("path", { className: "q", style: { "--i": "0" }, d: "M17.5 14L21 14" }),
          /* @__PURE__ */ jsx("path", { className: "q", style: { "--i": "4" }, d: "M17.5 17.5L17.5 21" }),
          /* @__PURE__ */ jsx("path", { className: "q", style: { "--i": "1" }, d: "M21 17.75L21 21" }),
          /* @__PURE__ */ jsx("path", { className: "q", style: { "--i": "3" }, d: "M14 20.25L14 21" })
        ]
      }
    )
  ] });
});
export {
  IconQrCode
};

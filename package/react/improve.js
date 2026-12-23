/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-improve{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-improve *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-improve .k{animation:pxi-twinkle .55s calc(var(--i)*120ms + 100ms) both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-improve .p{animation:pxi-improve-w .6s ease-in-out}@keyframes pxi-improve-w{25%{transform:translate(-1.6px,1.6px) rotate(-6deg)}50%{transform:translate(.8px,-.8px)}75%{transform:translate(-.6px,.6px)}}@keyframes pxi-twinkle{0%{transform:scale(0) rotate(-90deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.15) rotate(8deg);animation-timing-function:ease-in-out}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconImprove = forwardRef(function IconImprove2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-improve", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-improve ${className}` : "pxi pxi-improve",
        children: [
          /* @__PURE__ */ jsx("g", { className: "p", children: /* @__PURE__ */ jsx("path", { d: "M16.24 3.51A2.1 2.1 0 0 1 19.21 3.51L20.49 4.79A2.1 2.1 0 0 1 20.49 7.76L10.58 17.66A0.8 0.8 0 0 1 10.26 17.86L5.7 19.31A0.8 0.8 0 0 1 4.69 18.3L6.14 13.74A0.8 0.8 0 0 1 6.34 13.42ZM14.55 5.21L18.79 9.45" }) }),
          /* @__PURE__ */ jsx("g", { className: "k", style: { "--i": "0" }, children: /* @__PURE__ */ jsx("path", { d: "M5.5 2.5Q6.28 4.97 8.75 5.75Q6.28 6.53 5.5 9Q4.72 6.53 2.25 5.75Q4.72 4.97 5.5 2.5Z" }) }),
          /* @__PURE__ */ jsx("g", { className: "k", style: { "--i": "1" }, children: /* @__PURE__ */ jsx("path", { d: "M19 15.75Q19.6 17.65 21.5 18.25Q19.6 18.85 19 20.75Q18.4 18.85 16.5 18.25Q18.4 17.65 19 15.75Z" }) })
        ]
      }
    )
  ] });
});
export {
  IconImprove
};

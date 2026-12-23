/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-neural-network{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-neural-network *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-neural-network .n{animation:pxi-neural-network-n .9s calc(var(--i)*60ms)}@keyframes pxi-neural-network-n{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:scale(1.25)}32%{transform:scale(.94)}46%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-neural-network .a{animation:pxi-neural-network-a .9s}@keyframes pxi-neural-network-a{0%,10%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{stroke-dashoffset:-1;opacity:1}23%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{opacity:1}40%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-neural-network .c{animation:pxi-neural-network-c .9s}@keyframes pxi-neural-network-c{0%,24%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:scale(1.35)}62%{transform:scale(.94)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-neural-network .b{animation:pxi-neural-network-b .9s}@keyframes pxi-neural-network-b{0%,34%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{stroke-dashoffset:-1;opacity:1}45%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{opacity:1}62%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-neural-network .o{animation:pxi-neural-network-o .9s calc(var(--i)*60ms)}@keyframes pxi-neural-network-o{0%,50%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1.25)}86%{transform:scale(.96)}}}.pxi-neural-network [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconNeuralNetwork = forwardRef(function IconNeuralNetwork2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-neural-network", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-neural-network ${className}` : "pxi pxi-neural-network",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", pathLength: "1", style: { "--i": "0" }, d: "M7 7.25L10 10.4" }),
          /* @__PURE__ */ jsx("path", { className: "a", pathLength: "1", style: { "--i": "0" }, d: "M7 16.75L10 13.6" }),
          /* @__PURE__ */ jsx("path", { className: "b", pathLength: "1", style: { "--i": "0" }, d: "M14 10.4L17 7.25" }),
          /* @__PURE__ */ jsx("path", { className: "b", pathLength: "1", style: { "--i": "0" }, d: "M14 13.6L17 16.75" }),
          /* @__PURE__ */ jsx("path", { className: "n", style: { "--i": "0" }, d: "M2.75 5.5a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "n", style: { "--i": "1" }, d: "M2.75 18.5a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M9.25 12a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "o", style: { "--i": "0" }, d: "M16.25 5.5a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "o", style: { "--i": "1" }, d: "M16.25 18.5a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconNeuralNetwork
};

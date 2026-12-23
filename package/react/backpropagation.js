/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-backpropagation{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-backpropagation *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-backpropagation .a{animation:pxi-backpropagation-a 1.15s}@keyframes pxi-backpropagation-a{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,18%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}19%{opacity:1}60%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-backpropagation .n{animation:pxi-backpropagation-n .64s calc(var(--i)*180ms)}@keyframes pxi-backpropagation-n{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateX(.8px) scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateX(-1px) scale(1.18)}100%{transform:translateX(0) scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-backpropagation .l{animation:pxi-backpropagation-l 1.15s}@keyframes pxi-backpropagation-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(1.15,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:scale(.8,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-backpropagation [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBackpropagation = forwardRef(function IconBackpropagation2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-backpropagation", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-backpropagation ${className}` : "pxi pxi-backpropagation",
        children: [
          /* @__PURE__ */ jsx("path", { className: "n", style: { "--i": "2" }, d: "M2.25 7.25a2.4 2.4 0 1 1 4.8 0a2.4 2.4 0 1 1 -4.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "n", style: { "--i": "1" }, d: "M9.6 7.25a2.4 2.4 0 1 1 4.8 0a2.4 2.4 0 1 1 -4.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "n", style: { "--i": "0" }, d: "M16.95 7.25a2.4 2.4 0 1 1 4.8 0a2.4 2.4 0 1 1 -4.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M7.05 7.25H9.6M14.4 7.25H16.95" }),
          /* @__PURE__ */ jsx("path", { className: "a", pathLength: "1", d: "M19.35 13C18.5 19.5 6 20.25 4.6 13.5M2.2 16.2L4.25 13.58A0.5 0.5 0 0 1 4.94 13.48L7.6 15.4" })
        ]
      }
    )
  ] });
});
export {
  IconBackpropagation
};

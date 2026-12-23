/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-no-training{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-no-training *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-no-training .l{animation:pxi-no-training-l .9s}@keyframes pxi-no-training-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,34%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}35%{opacity:1}54%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-no-training .h{animation:pxi-no-training-h .9s}@keyframes pxi-no-training-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-8deg)}44%{transform:rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(5deg) scale(.97);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:rotate(-2deg)}88%{transform:none}}}.pxi-no-training [pathLength]{stroke-dasharray:1}.pxi-no-training .h{transform-box:view-box;transform-origin:11px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconNoTraining = forwardRef(function IconNoTraining2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-no-training", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-no-training ${className}` : "pxi pxi-no-training",
        children: [
          /* @__PURE__ */ jsx("g", { className: "h", children: /* @__PURE__ */ jsx("path", { d: "M8.25 21.5V18.4C5.2 17 3 14 3 10.5C3 8.8 3.5 7.3 4.4 6M7.1 3.55A8 8 0 0 1 11 2.5C15.3 2.5 18.7 5.7 19 9.9L20.75 13A.95 .95 0 0 1 19.95 14.4H18.75V14.9M14.5 21.5V18.75H16.4" }) }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M3 3L21 21" })
        ]
      }
    )
  ] });
});
export {
  IconNoTraining
};

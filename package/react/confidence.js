/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-confidence{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-confidence *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-confidence .c{animation:pxi-confidence-c 1.15s}@keyframes pxi-confidence-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(1,.45)}38%{transform:scale(1,.45);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:scale(1,1.05)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-confidence .l{animation:pxi-confidence-l 1.15s}@keyframes pxi-confidence-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(-4.8px)}38%{transform:translateX(-4.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:translateX(.7px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-confidence .r{animation:pxi-confidence-r 1.15s}@keyframes pxi-confidence-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(4.8px)}38%{transform:translateX(4.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:translateX(-.7px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-confidence .m{animation:pxi-confidence-m 1.15s}@keyframes pxi-confidence-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(2.07,1)}38%{transform:scale(2.07,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:scale(.84,1)}86%{transform:none}}}.pxi-confidence .c{transform-box:view-box;transform-origin:12px 15.25px}.pxi-confidence .m{transform-box:view-box;transform-origin:12px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconConfidence = forwardRef(function IconConfidence2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-confidence", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-confidence ${className}` : "pxi pxi-confidence",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M2 15.25C8.6 15.25 7.6 2.75 12 2.75C16.4 2.75 15.4 15.25 22 15.25" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M7.5 20H16.5" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M7.5 18.25V21.75" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M16.5 18.25V21.75" })
        ]
      }
    )
  ] });
});
export {
  IconConfidence
};

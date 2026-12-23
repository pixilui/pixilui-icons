/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-distribute-x{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-distribute-x *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-distribute-x .m{animation:pxi-distribute-x-m .9s}@keyframes pxi-distribute-x-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(-4.4px)}28%{transform:translateX(-4.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translateX(4.4px)}54%{transform:translateX(4.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:translateX(-1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:translateX(.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-distribute-x .l{animation:pxi-distribute-x-l .9s}@keyframes pxi-distribute-x-l{0%,16%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateX(-1.8px)}46%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-distribute-x .r{animation:pxi-distribute-x-r .9s}@keyframes pxi-distribute-x-r{0%,42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}51%{transform:translateX(1.8px)}72%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDistributeX = forwardRef(function IconDistributeX2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-distribute-x", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-distribute-x ${className}` : "pxi pxi-distribute-x",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M3 3L3 21" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M21 3L21 21" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M9 8.1A2.1 2.1 0 0 1 11.1 6L12.9 6A2.1 2.1 0 0 1 15 8.1L15 15.9A2.1 2.1 0 0 1 12.9 18L11.1 18A2.1 2.1 0 0 1 9 15.9Z" })
        ]
      }
    )
  ] });
});
export {
  IconDistributeX
};

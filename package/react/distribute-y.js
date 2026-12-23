/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-distribute-y{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-distribute-y *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-distribute-y .m{animation:pxi-distribute-y-m .9s}@keyframes pxi-distribute-y-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(-4.4px)}28%{transform:translateY(-4.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translateY(4.4px)}54%{transform:translateY(4.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:translateY(-1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:translateY(.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-distribute-y .l{animation:pxi-distribute-y-l .9s}@keyframes pxi-distribute-y-l{0%,16%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateY(-1.8px)}46%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-distribute-y .r{animation:pxi-distribute-y-r .9s}@keyframes pxi-distribute-y-r{0%,42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}51%{transform:translateY(1.8px)}72%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDistributeY = forwardRef(function IconDistributeY2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-distribute-y", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-distribute-y ${className}` : "pxi pxi-distribute-y",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M21 3L3 3" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M21 21L3 21" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M15.9 9A2.1 2.1 0 0 1 18 11.1L18 12.9A2.1 2.1 0 0 1 15.9 15L8.1 15A2.1 2.1 0 0 1 6 12.9L6 11.1A2.1 2.1 0 0 1 8.1 9Z" })
        ]
      }
    )
  ] });
});
export {
  IconDistributeY
};

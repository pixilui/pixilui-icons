/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-queue{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-queue *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-queue .q{animation:pxi-queue-q .55s calc((2 - var(--i))*80ms) both}@keyframes pxi-queue-q{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translateX(-8px);opacity:0}31%{transform:translateX(7px);opacity:0;animation-timing-function:cubic-bezier(.34,1.56,.64,1)}to{transform:none;opacity:1}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconQueue = forwardRef(function IconQueue2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-queue", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-queue ${className}` : "pxi pxi-queue",
        children: [
          /* @__PURE__ */ jsx("path", { className: "q", style: { "--i": "0" }, d: "M3.75 4.5L20.25 4.5" }),
          /* @__PURE__ */ jsx("path", { className: "q", style: { "--i": "1" }, d: "M3.75 9L20.25 9" }),
          /* @__PURE__ */ jsx("path", { className: "q", style: { "--i": "2" }, d: "M3 16A2.75 2.75 0 0 1 5.75 13.25L18.25 13.25A2.75 2.75 0 0 1 21 16L21 17.5A2.75 2.75 0 0 1 18.25 20.25L5.75 20.25A2.75 2.75 0 0 1 3 17.5Z" })
        ]
      }
    )
  ] });
});
export {
  IconQueue
};

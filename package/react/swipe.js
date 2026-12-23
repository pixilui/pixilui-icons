/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-swipe{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-swipe *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-swipe .f{animation:pxi-swipe-f 1.05s}@keyframes pxi-swipe-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(-11px)}34%{transform:translateX(-11px);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateX(1.4px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-swipe .a{animation:pxi-swipe-a 1.05s}@keyframes pxi-swipe-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:scale(0,1)}38%{transform:scale(0,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:scale(1.08,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-swipe .b{animation:pxi-swipe-b 1.05s}@keyframes pxi-swipe-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(-3px) scale(0,1)}46%{transform:translateX(-3px) scale(0,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateX(.8px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-swipe .c{animation:pxi-swipe-c 1.05s}@keyframes pxi-swipe-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(-3px) scale(0,1)}52%{transform:translateX(-3px) scale(0,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translateX(.8px)}95%{transform:none}}}.pxi-swipe .a{transform-box:view-box;transform-origin:2px 12px}.pxi-swipe .b{transform-box:view-box;transform-origin:11px 6.75px}.pxi-swipe .c{transform-box:view-box;transform-origin:11px 17.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSwipe = forwardRef(function IconSwipe2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-swipe", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-swipe ${className}` : "pxi pxi-swipe",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M13.25 12a4 4 0 1 1 8 0a4 4 0 1 1 -8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2 12H9.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M6 6.75H11" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M6 17.25H11" })
        ]
      }
    )
  ] });
});
export {
  IconSwipe
};

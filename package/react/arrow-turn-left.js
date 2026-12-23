/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-arrow-turn-left{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-arrow-turn-left *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-turn-left .l{animation:pxi-arrow-turn-left-l .85s}@keyframes pxi-arrow-turn-left-l{0%,2%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{stroke-dashoffset:-1;opacity:1}24.1%,26%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}27%{opacity:1}60%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-turn-left .h{animation:pxi-arrow-turn-left-h .85s}@keyframes pxi-arrow-turn-left-h{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translate(-7px,0);opacity:0}19%,46%{transform:translate(7px,0) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{opacity:1}70%{transform:translate(-2px,0) scale(1.08)}88%{transform:none}}}.pxi-arrow-turn-left [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconArrowTurnLeft = forwardRef(function IconArrowTurnLeft2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-arrow-turn-left", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-arrow-turn-left ${className}` : "pxi pxi-arrow-turn-left",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M18.75 20.75V13.5A5 5 0 0 0 13.75 8.5H4.25" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M8.75 3.75L4.71 7.79A1 1 0 0 0 4.71 9.21L8.75 13.25" })
        ]
      }
    )
  ] });
});
export {
  IconArrowTurnLeft
};

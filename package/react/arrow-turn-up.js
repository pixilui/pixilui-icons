/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-arrow-turn-up{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-arrow-turn-up *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-turn-up .l{animation:pxi-arrow-turn-up-l .85s}@keyframes pxi-arrow-turn-up-l{0%,2%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{stroke-dashoffset:-1;opacity:1}24.1%,26%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}27%{opacity:1}60%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-turn-up .h{animation:pxi-arrow-turn-up-h .85s}@keyframes pxi-arrow-turn-up-h{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translate(0,-7px);opacity:0}19%,46%{transform:translate(0,7px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{opacity:1}70%{transform:translate(0,-2px) scale(1.08)}88%{transform:none}}}.pxi-arrow-turn-up [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconArrowTurnUp = forwardRef(function IconArrowTurnUp2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-arrow-turn-up", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-arrow-turn-up ${className}` : "pxi pxi-arrow-turn-up",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M3.25 18.75L10.5 18.75A5 5 0 0 0 15.5 13.75L15.5 4.25" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M10.75 8.75L14.79 4.71A1 1 0 0 1 16.21 4.71L20.25 8.75" })
        ]
      }
    )
  ] });
});
export {
  IconArrowTurnUp
};

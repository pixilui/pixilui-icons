/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-elapsed{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-elapsed *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-elapsed .h{animation:pxi-elapsed-h .75s cubic-bezier(.23,1,.32,1)}@keyframes pxi-elapsed-h{from{transform:rotate(-1turn)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-elapsed .o{animation:pxi-elapsed-o .6s}@keyframes pxi-elapsed-o{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:scale(.92)}65%{transform:scale(1.03)}}:is([data-working],[aria-busy=true]) .pxi-elapsed .h{animation:pxi-elapsed-run 2.4s linear infinite}@keyframes pxi-elapsed-run{to{transform:rotate(1turn)}}}.pxi-elapsed .h{transform-box:view-box;transform-origin:12px 12px}[data-pxi-paused] .pxi-elapsed *{animation-play-state:paused!important}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconElapsed = forwardRef(function IconElapsed2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-elapsed", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-elapsed ${className}` : "pxi pxi-elapsed",
        children: [
          /* @__PURE__ */ jsx("path", { className: "o", d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M12 6.75V12L15.5 14.1" })
        ]
      }
    )
  ] });
});
export {
  IconElapsed
};

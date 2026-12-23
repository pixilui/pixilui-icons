/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-trace{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-trace *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-trace .l{animation:pxi-draw .6s cubic-bezier(.23,1,.32,1) both}:is([data-working],[aria-busy=true]) .pxi-trace .l{animation:pxi-trace-beat 1.4s linear infinite}@keyframes pxi-trace-beat{0%{stroke-dashoffset:1}50%{stroke-dashoffset:0}to{stroke-dashoffset:-1}}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}}.pxi-trace .l{stroke-dasharray:1}[data-pxi-paused] .pxi-trace *{animation-play-state:paused!important}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTrace = forwardRef(function IconTrace2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-trace", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-trace ${className}` : "pxi pxi-trace",
        children: /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M2 12.25L5.44 12.25A0.8 0.8 0 0 0 6.19 11.73L7.91 7.05A0.8 0.8 0 0 1 9.43 7.1L12.37 17.3A0.8 0.8 0 0 0 13.87 17.39L15.8 12.74A0.8 0.8 0 0 1 16.53 12.25L22 12.25" })
      }
    )
  ] });
});
export {
  IconTrace
};

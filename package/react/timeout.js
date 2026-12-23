/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-timeout{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-timeout *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-timeout .h{animation:pxi-timeout-sweep .7s cubic-bezier(.3,1.35,.5,1)}@keyframes pxi-timeout-sweep{from{transform:rotate(-1turn)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-timeout .v{animation:pxi-timeout-v .5s calc(var(--i)*60ms)}@keyframes pxi-timeout-v{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateX(-2px)}65%{transform:translateX(.5px)}}:is([data-working],[aria-busy=true]) .pxi-timeout .h{animation:pxi-timeout-tick 2.4s steps(8) infinite}@keyframes pxi-timeout-tick{to{transform:rotate(1turn)}}}.pxi-timeout .h{transform-box:view-box;transform-origin:12.5px 13.5px}[data-pxi-paused] .pxi-timeout *{animation-play-state:paused!important}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTimeout = forwardRef(function IconTimeout2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-timeout", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-timeout ${className}` : "pxi pxi-timeout",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M9.75 2.25H15.25M4.38 12.07A8.25 8.25 0 1 1 11.07 21.62M18.4 7.6L19.75 6.25" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "0" }, d: "M2.75 16.25L6.75 16.25" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "1" }, d: "M4.5 19.75L8.25 19.75" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M12.5 13.5L15.75 10.25" })
        ]
      }
    )
  ] });
});
export {
  IconTimeout
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-queued{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-queued *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-queued .r{animation:pxi-queued-flip .55s cubic-bezier(.3,1.35,.5,1)}@keyframes pxi-queued-flip{to{transform:rotate(.5turn)}}:is([data-working],[aria-busy=true]) .pxi-queued .r{animation:pxi-queued-work 1.3s infinite}@keyframes pxi-queued-work{0%{animation-timing-function:cubic-bezier(.3,1.35,.5,1)}42%,to{transform:rotate(.5turn)}}}[data-pxi-paused] .pxi-queued *{animation-play-state:paused!important}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconQueued = forwardRef(function IconQueued2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-queued", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-queued ${className}` : "pxi pxi-queued",
        children: /* @__PURE__ */ jsx("path", { className: "r", d: "M4.75 3H19.25M4.75 21H19.25M6.5 3V6.5A4 4 0 0 0 8.2 9.75L11.4 12L8.2 14.25A4 4 0 0 0 6.5 17.5V21M17.5 3V6.5A4 4 0 0 1 15.8 9.75L12.6 12L15.8 14.25A4 4 0 0 1 17.5 17.5V21M10.25 18H13.75" })
      }
    )
  ] });
});
export {
  IconQueued
};

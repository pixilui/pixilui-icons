/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-timer{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-timer *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-timer .b{animation:pxi-timer-b .95s}@keyframes pxi-timer-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}10%{transform:translateY(1.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateY(-.4px)}38%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-timer .f{animation:pxi-timer-f .95s}@keyframes pxi-timer-f{0%,6%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(1.03,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-timer .h{animation:pxi-timer-h .95s}@keyframes pxi-timer-h{0%,10%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(372deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:rotate(357deg)}100%{transform:rotate(360deg)}}}.pxi-timer .f{transform-box:view-box;transform-origin:12px 21.75px}.pxi-timer .h{transform-box:view-box;transform-origin:12px 13.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTimer = forwardRef(function IconTimer2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-timer", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-timer ${className}` : "pxi pxi-timer",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M9.75 2.25H14.25M12 2.25V5" }),
          /* @__PURE__ */ jsxs("g", { className: "f", children: [
            /* @__PURE__ */ jsx("path", { d: "M3.75 13.5a8.25 8.25 0 1 1 16.5 0a8.25 8.25 0 1 1 -16.5 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "h", d: "M12 13.5V9" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconTimer
};

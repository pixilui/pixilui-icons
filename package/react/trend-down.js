/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-trend-down{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-trend-down *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-trend-down .l{animation:pxi-trend-down-l .85s}@keyframes pxi-trend-down-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,20%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}21%{opacity:1}54%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-trend-down .h{animation:pxi-trend-down-h .85s}@keyframes pxi-trend-down-h{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translate(3px,3px);opacity:0}15%,44%{transform:translate(-4px,-4px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{opacity:1}60%{transform:translate(1.3px,1.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translate(-.3px,-0.3px)}}}.pxi-trend-down [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTrendDown = forwardRef(function IconTrendDown2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-trend-down", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-trend-down ${className}` : "pxi pxi-trend-down",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M2.25 6.5L8.18 12.43A0.8 0.8 0 0 0 9.32 12.43L12.43 9.32A0.8 0.8 0 0 1 13.57 9.32L21 16.75" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M15.5 17.25L20.5 17.25A1 1 0 0 0 21.5 16.25L21.5 11.25" })
        ]
      }
    )
  ] });
});
export {
  IconTrendDown
};

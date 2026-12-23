/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-autoscale{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-autoscale *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-autoscale .u{animation:pxi-autoscale-u 1.05s}@keyframes pxi-autoscale-u{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateY(5.6px);opacity:0}32%{transform:translateY(5.6px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{opacity:1}60%{transform:translateY(-1.1px)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-autoscale .l{animation:pxi-autoscale-l 1.05s}@keyframes pxi-autoscale-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateY(-5.6px);opacity:0}32%{transform:translateY(-5.6px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{opacity:1}60%{transform:translateY(1.1px)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-autoscale .m{animation:pxi-autoscale-m 1.05s}@keyframes pxi-autoscale-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(1.08,1.2)}32%{transform:scale(1.08,1.2);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(.95,.88);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-autoscale .d{animation:pxi-autoscale-d 1.05s}@keyframes pxi-autoscale-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(1.2)}32%{transform:scale(1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAutoscale = forwardRef(function IconAutoscale2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-autoscale", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-autoscale ${className}` : "pxi pxi-autoscale",
        children: [
          /* @__PURE__ */ jsx("path", { className: "m", d: "M3 11.65A2.4 2.4 0 0 1 5.4 9.25L18.6 9.25A2.4 2.4 0 0 1 21 11.65L21 12.35A2.4 2.4 0 0 1 18.6 14.75L5.4 14.75A2.4 2.4 0 0 1 3 12.35Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M6.7 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7 12L7.01 12M10.5 12H14" }),
          /* @__PURE__ */ jsx("path", { className: "u", d: "M5.5 6.25A2.5 2.5 0 0 1 5.75 2.75H18.25A2.5 2.5 0 0 1 18.5 6.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M5.5 17.75A2.5 2.5 0 0 0 5.75 21.25H18.25A2.5 2.5 0 0 0 18.5 17.75" })
        ]
      }
    )
  ] });
});
export {
  IconAutoscale
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-step-over{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-step-over *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-step-over .l{animation:pxi-step-over-l .85s}@keyframes pxi-step-over-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,18%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}19%{opacity:1}52%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-step-over .h{animation:pxi-step-over-h .85s}@keyframes pxi-step-over-h{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:translateY(2px);opacity:0}13%,40%{transform:translate(-3px,-4px) rotate(-40deg);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{opacity:1}58%{transform:translate(.4px,.9px) rotate(6deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-step-over .d{animation:pxi-step-over-d .85s}@keyframes pxi-step-over-d{0%,16%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translateY(1px) scale(1.25,.6)}46%{transform:translateY(1px) scale(1.25,.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateY(-1.3px) scale(.95,1.08);animation-timing-function:cubic-bezier(.55,0,1,.45)}82%{transform:none}}}.pxi-step-over [pathLength]{stroke-dasharray:1}.pxi-step-over .d{transform-box:view-box;transform-origin:12px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconStepOver = forwardRef(function IconStepOver2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-step-over", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-step-over ${className}` : "pxi pxi-step-over",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M3.25 13.5A9 9 0 0 1 20.2 10.6" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M20.75 5.75V11H15.5" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M10 18a2 2 0 1 1 4 0a2 2 0 1 1 -4 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconStepOver
};

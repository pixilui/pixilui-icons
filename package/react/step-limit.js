/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-step-limit{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-step-limit *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-step-limit .b{animation:pxi-step-limit-b 1.2s}@keyframes pxi-step-limit-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}6%{transform:translateY(.4px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translate(-14px,4px);opacity:0}15%{transform:translate(-13px,4px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{opacity:1}28%{transform:translate(-12px,8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translate(-9.4px,1.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:translate(-7px,4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translate(-3.4px,-2.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}68%{transform:translate(0,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}79%{transform:translateY(-4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-step-limit .c{animation:pxi-step-limit-c 1.2s}@keyframes pxi-step-limit-c{0%,75%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}81%{transform:translateY(-1px)}95%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-step-limit .s{animation:pxi-step-limit-s 1.2s}@keyframes pxi-step-limit-s{0%,27%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}31%{transform:translateY(.5px)}38%{transform:none}47%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}51%{transform:translateY(.5px)}58%{transform:none}67%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}71%{transform:translateY(.5px)}82%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconStepLimit = forwardRef(function IconStepLimit2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-step-limit", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-step-limit ${className}` : "pxi pxi-step-limit",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", d: "M2.5 21.5H7.5V17.5H12.5V13.5H21.5" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M13 3H21.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M15.1 9.75a1.9 1.9 0 1 1 3.8 0a1.9 1.9 0 1 1 -3.8 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconStepLimit
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-callout{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-callout *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-callout .b{animation:pxi-callout-b .9s}@keyframes pxi-callout-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(1,.1)}26%{transform:scale(1,.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(1,1.1)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-callout .i{animation:pxi-callout-i .9s}@keyframes pxi-callout-i{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(.2)}32%{transform:scale(.2);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1.16)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-callout .x{animation:pxi-callout-x .9s}@keyframes pxi-callout-x{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-2px) scale(.4,1)}32%{transform:translateX(-2px) scale(.4,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateX(.6px)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-callout .y{animation:pxi-callout-y .9s}@keyframes pxi-callout-y{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-2.4px) scale(.5,1)}38%{transform:translateX(-2.4px) scale(.5,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(.6px)}82%{transform:none}}}.pxi-callout .b{transform-box:view-box;transform-origin:3.5px 20px}.pxi-callout .x{transform-box:view-box;transform-origin:14.25px 7.5px}.pxi-callout .y{transform-box:view-box;transform-origin:7.5px 15px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCallout = forwardRef(function IconCallout2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-callout", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-callout ${className}` : "pxi pxi-callout",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M3.5 4V20" }),
          /* @__PURE__ */ jsx("path", { className: "i", d: "M7.25 7.5a2 2 0 1 1 4 0a2 2 0 1 1 -4 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "x", d: "M14.25 7.5H21" }),
          /* @__PURE__ */ jsx("path", { className: "y", d: "M7.5 13H21M7.5 18H16.5" })
        ]
      }
    )
  ] });
});
export {
  IconCallout
};

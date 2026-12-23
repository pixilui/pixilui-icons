/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-take-control{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-take-control *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-take-control .a{animation:pxi-take-control-a 1.05s}@keyframes pxi-take-control-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translate(5px,5px)}38%{transform:translate(5px,5px);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translate(-1.2px,-1.2px) rotate(-6deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:translate(.3px,.3px) rotate(1deg)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-take-control .k{animation:pxi-take-control-k 1.05s}@keyframes pxi-take-control-k{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translate(4px,4px);opacity:0}30%{transform:translate(5px,5px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{opacity:1}50%{transform:translate(-1.2px,-1.2px) scale(.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translate(.4px,.4px) scale(1.02)}88%{transform:none}}}.pxi-take-control .a{stroke-dasharray:2.43 2.24}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTakeControl = forwardRef(function IconTakeControl2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-take-control", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-take-control ${className}` : "pxi pxi-take-control",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M6.6 12.9L2.95 3.9A.75 .75 0 0 1 3.9 2.95L12.9 6.6" }),
          /* @__PURE__ */ jsx("path", { className: "k", d: "M10.09 11.5A1.1 1.1 0 0 1 11.5 10.09L19.04 12.89A1.1 1.1 0 0 1 19.06 14.95L16.47 15.96A0.9 0.9 0 0 0 15.96 16.47L14.95 19.06A1.1 1.1 0 0 1 12.89 19.04Z" })
        ]
      }
    )
  ] });
});
export {
  IconTakeControl
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-merge-queue{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-merge-queue *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-merge-queue .a{animation:pxi-merge-queue-a 1.1s}@keyframes pxi-merge-queue-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(-1px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateX(7.75px) scale(.8);opacity:0}35%{transform:translateX(-7px) scale(1);opacity:0}36%{opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateX(-5px);opacity:1;animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translateX(.5px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-merge-queue .b{animation:pxi-merge-queue-b 1.1s}@keyframes pxi-merge-queue-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(-.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translateX(7px);opacity:1}45%{transform:translateX(-4px);opacity:0;animation-timing-function:steps(1)}46%{transform:translateX(-4px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{opacity:1}80%{transform:translateX(.4px)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-merge-queue .m{animation:pxi-merge-queue-m 1.1s}@keyframes pxi-merge-queue-m{0%,28%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateX(.9px) scale(1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-merge-queue .l{animation:pxi-merge-queue-l 1.1s}@keyframes pxi-merge-queue-l{0%,28%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateX(.9px);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMergeQueue = forwardRef(function IconMergeQueue2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-merge-queue", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-merge-queue ${className}` : "pxi pxi-merge-queue",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M18.75 2.25V9.25M18.75 14.75V21.75" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M16 12a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M9 12a2 2 0 1 1 4 0a2 2 0 1 1 -4 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2 12a2 2 0 1 1 4 0a2 2 0 1 1 -4 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconMergeQueue
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-merge-conflict{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-merge-conflict *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-merge-conflict .l{animation:pxi-merge-conflict-l .9s}@keyframes pxi-merge-conflict-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,14%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}15%{opacity:1}34%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{stroke-dashoffset:.3;animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{stroke-dashoffset:0}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-merge-conflict .c{animation:pxi-merge-conflict-c .9s}@keyframes pxi-merge-conflict-c{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translate(1.4px,1px)}62%{transform:translateX(-.3px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-merge-conflict .e{animation:pxi-merge-conflict-e .9s}@keyframes pxi-merge-conflict-e{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(-1px) scale(.9)}34%{transform:translateY(-1px) scale(.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:rotate(12deg) scale(1.1);animation-timing-function:ease-in-out}54%{transform:rotate(-10deg) scale(1.1);animation-timing-function:ease-in-out}64%{transform:rotate(7deg);animation-timing-function:ease-in-out}74%{transform:rotate(-4deg);animation-timing-function:ease-in-out}86%{transform:rotate(1deg)}}}.pxi-merge-conflict [pathLength]{stroke-dasharray:1}.pxi-merge-conflict .e{transform-box:view-box;transform-origin:18px 11.8px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMergeConflict = forwardRef(function IconMergeConflict2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-merge-conflict", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-merge-conflict ${className}` : "pxi pxi-merge-conflict",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M6 8L6 16" }),
          /* @__PURE__ */ jsx("path", { d: "M3.25 5.25a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { d: "M3.25 18.75a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M6 8A8 8 0 0 0 14 15.5L15.6 16.9" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M15.25 18.75a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsxs("g", { className: "e", children: [
            /* @__PURE__ */ jsx("path", { d: "M18 3V8" }),
            /* @__PURE__ */ jsx("path", { d: "M17.7 11.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM18 11.5L18.01 11.5" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconMergeConflict
};

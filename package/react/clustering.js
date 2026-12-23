/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-clustering{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-clustering *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-clustering .a{animation:pxi-clustering-a 1s}@keyframes pxi-clustering-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(-4px,12px)}32%{transform:translate(-4px,12px);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translate(.4px,-.6px)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-clustering .b{animation:pxi-clustering-b 1s}@keyframes pxi-clustering-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(11px,-6px)}32%{transform:translate(11px,-6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateX(-.6px)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-clustering .c{animation:pxi-clustering-c 1s}@keyframes pxi-clustering-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(1px,6px)}32%{transform:translate(1px,6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateY(-.6px)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-clustering .d{animation:pxi-clustering-d 1s}@keyframes pxi-clustering-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(-6px,-7px)}32%{transform:translate(-6px,-7px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateX(.4px) scale(1.19)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-clustering .e{animation:pxi-clustering-e 1s}@keyframes pxi-clustering-e{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(-4px,7px)}32%{transform:translate(-4px,7px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translate(.6px,-.6px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-clustering .r{animation:pxi-clustering-r 1s}@keyframes pxi-clustering-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.12);opacity:0}19%,42%{transform:scale(1.19);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{opacity:1}70%{transform:scale(.95)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-clustering .q{animation:pxi-clustering-q 1s}@keyframes pxi-clustering-q{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.12);opacity:0}19%,46%{transform:scale(1.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{opacity:1}74%{transform:scale(.9)}90%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconClustering = forwardRef(function IconClustering2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-clustering", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-clustering ${className}` : "pxi pxi-clustering",
        children: [
          /* @__PURE__ */ jsx("path", { className: "r", d: "M2.75 8.75a6 6 0 1 1 12 0a6 6 0 1 1 -12 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "q", d: "M15.55 18.4a2.85 2.85 0 1 1 5.7 0a2.85 2.85 0 1 1 -5.7 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M8.45 6a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM8.75 6L8.76 6" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M6 10.3a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6.3 10.3L6.31 10.3" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M10.9 10.3a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM11.2 10.3L11.21 10.3" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M18.1 18.4a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM18.4 18.4L18.41 18.4" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M19.2 5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM19.5 5L19.51 5" })
        ]
      }
    )
  ] });
});
export {
  IconClustering
};

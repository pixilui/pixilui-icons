/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-pipeline{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-pipeline *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pipeline .a{animation:pxi-pipeline-a .9s}@keyframes pxi-pipeline-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(-.7px) scale(1.22)}34%{transform:scale(.95)}48%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pipeline .l{animation:pxi-pipeline-l .9s}@keyframes pxi-pipeline-l{0%,8%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:-1;opacity:1}18.1%,20%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}21%{opacity:1}36%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pipeline .b{animation:pxi-pipeline-b .9s}@keyframes pxi-pipeline-b{0%,32%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateX(.6px) scale(1.25)}62%{transform:scale(.95)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pipeline .m{animation:pxi-pipeline-m .9s}@keyframes pxi-pipeline-m{0%,36%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{stroke-dashoffset:-1;opacity:1}46.1%,48%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}49%{opacity:1}62%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pipeline .c{animation:pxi-pipeline-c .9s}@keyframes pxi-pipeline-c{0%,58%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:translateX(.9px) scale(1.25)}90%{transform:scale(.97)}}}.pxi-pipeline [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPipeline = forwardRef(function IconPipeline2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-pipeline", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-pipeline ${className}` : "pxi pxi-pipeline",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M1.75 12a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M6.75 12H9.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M9.5 12a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "m", pathLength: "1", d: "M14.5 12H17.25" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M17.25 12a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconPipeline
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-batch-job{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-batch-job *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-batch-job .x{animation:pxi-batch-job-x 1.15s}@keyframes pxi-batch-job-x{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateX(-1.2px) skewX(3deg);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateX(9px) skewX(-5deg);opacity:0}41%{transform:translateX(-11px) skewX(-5deg);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{opacity:1}76%{transform:translateX(.8px) skewX(2deg)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-batch-job .w{animation:pxi-batch-job-w 1.15s}@keyframes pxi-batch-job-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:rotate(-30deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(370deg)}92%{transform:rotate(360deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-batch-job .l{animation:pxi-batch-job-l 1.15s}@keyframes pxi-batch-job-l{0%{animation-timing-function:ease-in-out}30%{transform:translateY(.4px);animation-timing-function:ease-in-out}50%{transform:translateY(-.2px);animation-timing-function:ease-in-out}70%{transform:translateY(.3px);animation-timing-function:ease-in-out}88%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBatchJob = forwardRef(function IconBatchJob2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-batch-job", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-batch-job ${className}` : "pxi pxi-batch-job",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "x", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.75 7.1A1.6 1.6 0 0 1 4.35 5.5L6.15 5.5A1.6 1.6 0 0 1 7.75 7.1L7.75 10.4A1.6 1.6 0 0 1 6.15 12L4.35 12A1.6 1.6 0 0 1 2.75 10.4Z" }),
            /* @__PURE__ */ jsx("path", { d: "M9.5 7.1A1.6 1.6 0 0 1 11.1 5.5L12.9 5.5A1.6 1.6 0 0 1 14.5 7.1L14.5 10.4A1.6 1.6 0 0 1 12.9 12L11.1 12A1.6 1.6 0 0 1 9.5 10.4Z" }),
            /* @__PURE__ */ jsx("path", { d: "M16.25 7.1A1.6 1.6 0 0 1 17.85 5.5L19.65 5.5A1.6 1.6 0 0 1 21.25 7.1L21.25 10.4A1.6 1.6 0 0 1 19.65 12L17.85 12A1.6 1.6 0 0 1 16.25 10.4Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M2 15.25H22" }),
          /* @__PURE__ */ jsx("path", { className: "w", style: { "--i": "0" }, d: "M4 19a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1 -3 0ZM5.5 17.5V18.2" }),
          /* @__PURE__ */ jsx("path", { className: "w", style: { "--i": "1" }, d: "M10.5 19a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1 -3 0ZM12 17.5V18.2" }),
          /* @__PURE__ */ jsx("path", { className: "w", style: { "--i": "2" }, d: "M17 19a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1 -3 0ZM18.5 17.5V18.2" })
        ]
      }
    )
  ] });
});
export {
  IconBatchJob
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-scan{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-scan *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-scan .k{animation:pxi-twinkle .55s calc(var(--i)*120ms + 120ms) both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-scan .c{animation:pxi-ai-scan-in .55s}@keyframes pxi-ai-scan-in{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translate(calc(var(--x)*-1.8px),calc(var(--y)*-1.8px))}65%{transform:translate(calc(var(--x)*.4px),calc(var(--y)*.4px))}}@keyframes pxi-twinkle{0%{transform:scale(0) rotate(-90deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.15) rotate(8deg);animation-timing-function:ease-in-out}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiScan = forwardRef(function IconAiScan2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-scan", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-scan ${className}` : "pxi pxi-ai-scan",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", style: { "--x": "-1", "--y": "1" }, d: "M8 21L7.5 21A4.5 4.5 0 0 1 3 16.5L3 16" }),
          /* @__PURE__ */ jsx("path", { className: "c", style: { "--x": "1", "--y": "1" }, d: "M16 21L16.5 21A4.5 4.5 0 0 0 21 16.5L21 16" }),
          /* @__PURE__ */ jsx("path", { className: "c", style: { "--x": "-1", "--y": "-1" }, d: "M8 3H7.5A4.5 4.5 0 0 0 3 7.5V8" }),
          /* @__PURE__ */ jsx("path", { className: "c", style: { "--x": "1", "--y": "-1" }, d: "M16 3H16.5A4.5 4.5 0 0 1 21 7.5V8" }),
          /* @__PURE__ */ jsx("g", { className: "k", style: { "--i": "0" }, children: /* @__PURE__ */ jsx("path", { d: "M10.25 9.5Q11.13 12.62 14.25 13.5Q11.13 14.38 10.25 17.5Q9.37 14.38 6.25 13.5Q9.37 12.62 10.25 9.5Z" }) }),
          /* @__PURE__ */ jsx("g", { className: "k", style: { "--i": "1" }, children: /* @__PURE__ */ jsx("path", { d: "M15.75 6Q16.29 7.71 18 8.25Q16.29 8.79 15.75 10.5Q15.21 8.79 13.5 8.25Q15.21 7.71 15.75 6Z" }) })
        ]
      }
    )
  ] });
});
export {
  IconAiScan
};

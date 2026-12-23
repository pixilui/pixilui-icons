/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-structured-output{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-structured-output *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-structured-output .a{animation:pxi-structured-output-a 1s}@keyframes pxi-structured-output-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translate(-1px,-2.6px) rotate(-24deg)}34%{transform:translate(-1px,-2.6px) rotate(-24deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translate(.4px,.3px) rotate(2deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-structured-output .b{animation:pxi-structured-output-b 1s}@keyframes pxi-structured-output-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translate(1.4px,2.4px) rotate(20deg)}38%{transform:translate(1.4px,2.4px) rotate(20deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translate(-.3px,-.3px) rotate(-2deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-structured-output .l{animation:pxi-structured-output-l 1s}@keyframes pxi-structured-output-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(-1px)}36%{transform:translateX(-1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:translateX(1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-structured-output .r{animation:pxi-structured-output-r 1s}@keyframes pxi-structured-output-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(1px)}36%{transform:translateX(1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:translateX(-1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconStructuredOutput = forwardRef(function IconStructuredOutput2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-structured-output", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-structured-output ${className}` : "pxi pxi-structured-output",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M7 3.5H6.5A2.5 2.5 0 0 0 4 6V9.6A2.4 2.4 0 0 1 1.9 12A2.4 2.4 0 0 1 4 14.4V18A2.5 2.5 0 0 0 6.5 20.5H7" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M17 3.5H17.5A2.5 2.5 0 0 1 20 6V9.6A2.4 2.4 0 0 0 22.1 12A2.4 2.4 0 0 0 20 14.4V18A2.5 2.5 0 0 1 17.5 20.5H17" }),
          /* @__PURE__ */ jsxs("g", { className: "a", children: [
            /* @__PURE__ */ jsx("path", { d: "M8.1 9a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM8.4 9L8.41 9" }),
            /* @__PURE__ */ jsx("path", { d: "M11.5 9H15.75" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M8.1 15a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM8.4 15L8.41 15" }),
            /* @__PURE__ */ jsx("path", { d: "M11.5 15H14.25" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconStructuredOutput
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-chain-of-thought{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-chain-of-thought *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chain-of-thought .a{animation:pxi-chain-of-thought-a 1.1s}@keyframes pxi-chain-of-thought-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:scale(1.16);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chain-of-thought .b{animation:pxi-chain-of-thought-b 1.1s}@keyframes pxi-chain-of-thought-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(.2)}24%{transform:scale(.2);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:scale(1.14);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chain-of-thought .c{animation:pxi-chain-of-thought-c 1.1s}@keyframes pxi-chain-of-thought-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(.15)}38%{transform:scale(.15);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1.12);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chain-of-thought .s{animation:pxi-chain-of-thought-s 1.1s}@keyframes pxi-chain-of-thought-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(0)}52%{transform:rotate(-90deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(1.19)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chain-of-thought .l{animation:pxi-chain-of-thought-l 1.1s}@keyframes pxi-chain-of-thought-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(0)}32%{transform:scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1.14)}70%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconChainOfThought = forwardRef(function IconChainOfThought2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-chain-of-thought", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-chain-of-thought ${className}` : "pxi pxi-chain-of-thought",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.75 19.4a1.85 1.85 0 1 1 3.7 0a1.85 1.85 0 1 1 -3.7 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M6.1 18L7.4 16.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M6.7 14.6a2.9 2.9 0 1 1 5.8 0a2.9 2.9 0 1 1 -5.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M11.6 12.4L12.4 11.6" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M10.75 8a5.25 5.25 0 1 1 10.5 0a5.25 5.25 0 1 1 -10.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M16 5.6Q16.48 7.52 18.4 8Q16.48 8.48 16 10.4Q15.52 8.48 13.6 8Q15.52 7.52 16 5.6Z" })
        ]
      }
    )
  ] });
});
export {
  IconChainOfThought
};

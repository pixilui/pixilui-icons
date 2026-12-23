/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-inference{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-inference *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-inference .i{animation:pxi-inference-i .9s}@keyframes pxi-inference-i{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translateX(7px) scale(.4);opacity:0}23%,56%{transform:translateX(-4px) scale(.6);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{opacity:1}86%{transform:translateX(.4px)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-inference .c{animation:pxi-inference-c .9s}@keyframes pxi-inference-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(.88)}28%{transform:scale(.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:scale(1.1,1.04)}62%{transform:scale(.99)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-inference .z{animation:pxi-inference-z .9s}@keyframes pxi-inference-z{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:rotate(180deg) scale(1.4)}68%{transform:rotate(180deg) scale(.95)}100%{transform:rotate(180deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-inference .o{animation:pxi-inference-o .9s}@keyframes pxi-inference-o{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateX(5px);opacity:0}17%,40%{transform:translateX(-7px) scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{opacity:1}68%{transform:translateX(1.4px)}86%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconInference = forwardRef(function IconInference2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-inference", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-inference ${className}` : "pxi pxi-inference",
        children: [
          /* @__PURE__ */ jsx("path", { className: "i", d: "M2.45 7.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM2.75 7.5L2.76 7.5M2.45 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM2.75 12L2.76 12M2.45 16.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM2.75 16.5L2.76 16.5" }),
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M6.75 8.5A3 3 0 0 1 9.75 5.5L12.75 5.5A3 3 0 0 1 15.75 8.5L15.75 15.5A3 3 0 0 1 12.75 18.5L9.75 18.5A3 3 0 0 1 6.75 15.5Z" }),
            /* @__PURE__ */ jsx("path", { className: "z", d: "M11.25 9.6Q11.78 11.47 13.65 12Q11.78 12.53 11.25 14.4Q10.72 12.53 8.85 12Q10.72 11.47 11.25 9.6Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "o", d: "M18 12L21.75 12M19.9 9.75L21.68 11.66A0.5 0.5 0 0 1 21.68 12.34L19.9 14.25" })
        ]
      }
    )
  ] });
});
export {
  IconInference
};

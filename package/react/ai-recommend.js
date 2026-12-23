/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-recommend{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-recommend *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-recommend .h{animation:pxi-ai-recommend-h 1s}@keyframes pxi-ai-recommend-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(1px) rotate(15deg)}28%{transform:translateY(1px) rotate(15deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateY(-1px) rotate(-13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(4deg)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-recommend .s{animation:pxi-ai-recommend-s 1s}@keyframes pxi-ai-recommend-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-.6px) rotate(-15deg)}34%{transform:translateY(-.6px) rotate(-15deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translate(-1.4px,-1.6px) rotate(70deg) scale(.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:translate(.2px,.2px) rotate(98deg) scale(1.08)}92%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-ai-recommend .h{transform-box:view-box;transform-origin:6px 20.75px}.pxi-ai-recommend .s{transform-box:view-box;transform-origin:5.6px 5.4px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiRecommend = forwardRef(function IconAiRecommend2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-recommend", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-recommend ${className}` : "pxi pxi-ai-recommend",
        children: [
          /* @__PURE__ */ jsx("path", { className: "h", d: "M2.75 12.25A1.75 1.75 0 0 1 4.5 10.5L5.25 10.5A1.75 1.75 0 0 1 7 12.25L7 19A1.75 1.75 0 0 1 5.25 20.75L4.5 20.75A1.75 1.75 0 0 1 2.75 19ZM10 11.22A1.6 1.6 0 0 1 10.06 10.78L11.96 4.14A1.6 1.6 0 0 1 13.94 3.05L14.48 3.2A1.9 1.9 0 0 1 15.8 5.45L15.1 8.54A0.7 0.7 0 0 0 15.78 9.4L18.72 9.4A2.5 2.5 0 0 1 21.18 12.33L20.17 18.11A3.2 3.2 0 0 1 17.01 20.75L11.75 20.75A1.75 1.75 0 0 1 10 19Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M5.6 1.9Q6.3 4.7 9.1 5.4Q6.3 6.1 5.6 8.9Q4.9 6.1 2.1 5.4Q4.9 4.7 5.6 1.9Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiRecommend
};

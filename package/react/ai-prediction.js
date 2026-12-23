/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-prediction{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-prediction *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-prediction .s{animation:pxi-ai-prediction-s 1.25s}@keyframes pxi-ai-prediction-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translate(-3px,1.2px) rotate(-60deg) scale(.7);animation-timing-function:ease-in-out}38%{transform:translateY(-2.8px) rotate(20deg) scale(.55);animation-timing-function:ease-in-out}54%{transform:translate(3px,.8px) rotate(90deg) scale(.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:translateY(-.4px) rotate(188deg) scale(1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-prediction .b{animation:pxi-ai-prediction-b 1.25s}@keyframes pxi-ai-prediction-b{0%{animation-timing-function:ease-in-out}10%{transform:translateX(-1.1px);animation-timing-function:ease-in-out}20%{transform:translateX(1.1px);animation-timing-function:ease-in-out}30%{transform:translateX(-1.1px);animation-timing-function:ease-in-out}40%{transform:translateX(1.1px);animation-timing-function:ease-in-out}50%{transform:translateX(-.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:scale(1.04)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-prediction .t{animation:pxi-ai-prediction-t 1.25s}@keyframes pxi-ai-prediction-t{0%,54%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1.05,.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:none}}}.pxi-ai-prediction .b{transform-box:view-box;transform-origin:12px 17px}.pxi-ai-prediction .s{transform-box:view-box;transform-origin:12px 9.75px}.pxi-ai-prediction .t{transform-box:view-box;transform-origin:12px 21.6px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiPrediction = forwardRef(function IconAiPrediction2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-prediction", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-prediction ${className}` : "pxi pxi-ai-prediction",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M4.5 9.75a7.5 7.5 0 1 1 15 0a7.5 7.5 0 1 1 -15 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M7.1 17.75L5.6 20.1A1 1 0 0 0 6.45 21.6H17.55A1 1 0 0 0 18.4 20.1L16.9 17.75" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 6.15Q12.72 9.03 15.6 9.75Q12.72 10.47 12 13.35Q11.28 10.47 8.4 9.75Q11.28 9.03 12 6.15Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiPrediction
};

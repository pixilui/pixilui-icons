/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-compare-answers{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-compare-answers *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-compare-answers .s{animation:pxi-compare-answers-s 1.15s}@keyframes pxi-compare-answers-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateY(-1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:translate(-11px,.6px) rotate(-90deg)}46%{transform:translate(-11px,.6px) rotate(-90deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translate(-5.5px,-2px) rotate(-40deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateY(.8px) rotate(6deg) scale(1.15);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-compare-answers .a{animation:pxi-compare-answers-a 1.15s}@keyframes pxi-compare-answers-a{0%,26%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:translateY(1px) scale(1.03,.92)}46%{transform:translateY(1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-compare-answers .b{animation:pxi-compare-answers-b 1.15s}@keyframes pxi-compare-answers-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateY(-1.6px)}60%{transform:translateY(-1.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(.7px) scale(1.03,.93);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:none}}}.pxi-compare-answers .s{transform-box:view-box;transform-origin:17.5px 4.6px}.pxi-compare-answers .a{transform-box:view-box;transform-origin:6.5px 21.5px}.pxi-compare-answers .b{transform-box:view-box;transform-origin:17.5px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCompareAnswers = forwardRef(function IconCompareAnswers2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-compare-answers", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-compare-answers ${className}` : "pxi pxi-compare-answers",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2 12.75A2.75 2.75 0 0 1 4.75 10L8.25 10A2.75 2.75 0 0 1 11 12.75L11 18.75A2.75 2.75 0 0 1 8.25 21.5L4.75 21.5A2.75 2.75 0 0 1 2 18.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M13 12.75A2.75 2.75 0 0 1 15.75 10L19.25 10A2.75 2.75 0 0 1 22 12.75L22 18.75A2.75 2.75 0 0 1 19.25 21.5L15.75 21.5A2.75 2.75 0 0 1 13 18.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M4.9 14H8.1M4.9 17.4H6.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M15.9 14H19.1M15.9 17.4H17.75" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M17.5 1.6Q18.1 4 20.5 4.6Q18.1 5.2 17.5 7.6Q16.9 5.2 14.5 4.6Q16.9 4 17.5 1.6Z" })
        ]
      }
    )
  ] });
});
export {
  IconCompareAnswers
};

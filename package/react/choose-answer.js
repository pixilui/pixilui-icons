/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-choose-answer{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-choose-answer *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-choose-answer .d{animation:pxi-choose-answer-d 1.1s}@keyframes pxi-choose-answer-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(-7px) scale(1.6)}30%{transform:translateY(-7px) scale(1.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateY(7px) scale(1.6)}60%{transform:translateY(7px) scale(1.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateY(-.4px) scale(2.2)}100%{transform:translateY(0) scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-choose-answer .a{animation:pxi-choose-answer-a 1.1s}@keyframes pxi-choose-answer-a{0%,14%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(1.15)}40%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-choose-answer .c{animation:pxi-choose-answer-c 1.1s}@keyframes pxi-choose-answer-c{0%,44%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1.15)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-choose-answer .b{animation:pxi-choose-answer-b 1.1s}@keyframes pxi-choose-answer-b{0%,72%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:scale(1.2)}98%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-choose-answer .x{animation:pxi-choose-answer-x 1.1s}@keyframes pxi-choose-answer-x{0%,14%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateX(1.2px)}42%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-choose-answer .z{animation:pxi-choose-answer-z 1.1s}@keyframes pxi-choose-answer-z{0%,44%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateX(1.2px)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-choose-answer .y{animation:pxi-choose-answer-y 1.1s}@keyframes pxi-choose-answer-y{0%,72%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:translateX(1.4px)}98%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconChooseAnswer = forwardRef(function IconChooseAnswer2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-choose-answer", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-choose-answer ${className}` : "pxi pxi-choose-answer",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.25 5a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.25 12a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M2.25 19a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M4.7 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM5 12L5.01 12" }),
          /* @__PURE__ */ jsx("path", { className: "x", d: "M11.5 5H20" }),
          /* @__PURE__ */ jsx("path", { className: "y", d: "M11.5 12H21.5" }),
          /* @__PURE__ */ jsx("path", { className: "z", d: "M11.5 19H17.5" })
        ]
      }
    )
  ] });
});
export {
  IconChooseAnswer
};

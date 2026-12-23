/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-rate-answer{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-rate-answer *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rate-answer .s{animation:pxi-rate-answer-s 1s}@keyframes pxi-rate-answer-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-26deg) scale(.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:rotate(164deg) scale(1.12);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(138deg)}92%{transform:rotate(144deg)}100%{transform:rotate(144deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rate-answer .b{animation:pxi-rate-answer-b 1s}@keyframes pxi-rate-answer-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.03,.93)}26%{transform:scale(1.03,.93);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateY(-1.4px) rotate(-3deg) scale(.98,1.04);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateY(.3px) rotate(1deg)}86%{transform:none}}}.pxi-rate-answer .b{transform-box:view-box;transform-origin:4px 21.5px}.pxi-rate-answer .s{transform-box:view-box;transform-origin:12px 10.7px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRateAnswer = forwardRef(function IconRateAnswer2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-rate-answer", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-rate-answer ${className}` : "pxi pxi-rate-answer",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.75 8A5 5 0 0 1 7.75 3L16.25 3A5 5 0 0 1 21.25 8L21.25 13.25A5 5 0 0 1 16.25 18.25L8.73 18.25A1.6 1.6 0 0 0 7.85 18.52L4.77 20.56A1.3 1.3 0 0 1 2.75 19.48Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M11.54 7.24A0.5 0.5 0 0 1 12.46 7.24L13.19 8.89A0.2 0.2 0 0 0 13.35 9.01L15.15 9.2A0.5 0.5 0 0 1 15.43 10.07L14.08 11.27A0.2 0.2 0 0 0 14.02 11.46L14.4 13.23A0.5 0.5 0 0 1 13.66 13.77L12.1 12.86A0.2 0.2 0 0 0 11.9 12.86L10.34 13.77A0.5 0.5 0 0 1 9.6 13.23L9.98 11.46A0.2 0.2 0 0 0 9.92 11.27L8.57 10.07A0.5 0.5 0 0 1 8.85 9.2L10.65 9.01A0.2 0.2 0 0 0 10.81 8.89Z" })
        ]
      }
    )
  ] });
});
export {
  IconRateAnswer
};

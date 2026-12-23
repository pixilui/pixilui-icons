/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-self-correct{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-self-correct *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-self-correct .x{animation:pxi-self-correct-x 1.15s}@keyframes pxi-self-correct-x{0%{animation-timing-function:ease-in-out}8%{transform:rotate(-14deg);animation-timing-function:ease-in-out}16%{transform:rotate(14deg);animation-timing-function:ease-in-out}24%{transform:rotate(-6deg)}34%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-self-correct .a{animation:pxi-self-correct-a 1.15s}@keyframes pxi-self-correct-a{0%,8%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:-1;opacity:1}19%,28%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}29%{opacity:1}52%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-self-correct .h{animation:pxi-self-correct-h 1.15s}@keyframes pxi-self-correct-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translate(-2px,-2px);opacity:0}42%{transform:translate(-3px,-2px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{opacity:1}60%{transform:translate(.6px,.6px)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-self-correct .k{animation:pxi-self-correct-k 1.15s}@keyframes pxi-self-correct-k{0%,20%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{stroke-dashoffset:-1;opacity:1}33%,52%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}53%{opacity:1}78%{stroke-dashoffset:0;opacity:1}}}.pxi-self-correct [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSelfCorrect = forwardRef(function IconSelfCorrect2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-self-correct", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-self-correct ${className}` : "pxi pxi-self-correct",
        children: [
          /* @__PURE__ */ jsx("path", { className: "x", d: "M2.8 14.8L7.2 19.2M7.2 14.8L2.8 19.2" }),
          /* @__PURE__ */ jsx("path", { className: "a", pathLength: "1", d: "M5.5 11A6.6 6.6 0 0 1 17.6 9.6" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M18.4 5.6V9.2A.8 .8 0 0 1 17.6 10H14.1" }),
          /* @__PURE__ */ jsx("path", { className: "k", pathLength: "1", d: "M14.1 17.4L16.39 19.6A0.4 0.4 0 0 0 16.97 19.57L21.3 14.3" })
        ]
      }
    )
  ] });
});
export {
  IconSelfCorrect
};

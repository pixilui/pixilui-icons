/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-foundation-model{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-foundation-model *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-foundation-model .b{animation:pxi-foundation-model-b 1.1s}@keyframes pxi-foundation-model-b{0%,60%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(.6px) scale(1.03,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-foundation-model .l{animation:pxi-foundation-model-l 1.1s}@keyframes pxi-foundation-model-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(-2.4px) rotate(-6deg)}38%{transform:translateX(-2.4px) rotate(-6deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translateX(.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateY(.4px) scale(1.04,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-foundation-model .r{animation:pxi-foundation-model-r 1.1s}@keyframes pxi-foundation-model-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(2.4px) rotate(6deg)}38%{transform:translateX(2.4px) rotate(6deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translateX(-.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateY(.4px) scale(1.04,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-foundation-model .t{animation:pxi-foundation-model-t 1.1s}@keyframes pxi-foundation-model-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(.5px) scale(1.06,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:translateY(-3.2px) rotate(-16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateY(-3.2px) rotate(10deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}64%{transform:translateY(.8px) scale(1.08,.82);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateY(-.4px)}94%{transform:none}}}.pxi-foundation-model .b{transform-box:view-box;transform-origin:12px 21.5px}.pxi-foundation-model .l{transform-box:view-box;transform-origin:7.4px 16px}.pxi-foundation-model .r{transform-box:view-box;transform-origin:16.6px 16px}.pxi-foundation-model .t{transform-box:view-box;transform-origin:12px 9.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFoundationModel = forwardRef(function IconFoundationModel2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-foundation-model", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-foundation-model ${className}` : "pxi pxi-foundation-model",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.25 18A2 2 0 0 1 4.25 16L19.75 16A2 2 0 0 1 21.75 18L21.75 19.5A2 2 0 0 1 19.75 21.5L4.25 21.5A2 2 0 0 1 2.25 19.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M3.75 10.95A1.7 1.7 0 0 1 5.45 9.25L9.3 9.25A1.7 1.7 0 0 1 11 10.95L11 14.3A1.7 1.7 0 0 1 9.3 16L5.45 16A1.7 1.7 0 0 1 3.75 14.3Z" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M13 10.95A1.7 1.7 0 0 1 14.7 9.25L18.55 9.25A1.7 1.7 0 0 1 20.25 10.95L20.25 14.3A1.7 1.7 0 0 1 18.55 16L14.7 16A1.7 1.7 0 0 1 13 14.3Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M8.4 4.2A1.7 1.7 0 0 1 10.1 2.5L13.95 2.5A1.7 1.7 0 0 1 15.65 4.2L15.65 7.55A1.7 1.7 0 0 1 13.95 9.25L10.1 9.25A1.7 1.7 0 0 1 8.4 7.55Z" })
        ]
      }
    )
  ] });
});
export {
  IconFoundationModel
};

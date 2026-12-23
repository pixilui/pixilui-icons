/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-fallback-model{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-fallback-model *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fallback-model .a{animation:pxi-fallback-model-a 1.1s}@keyframes pxi-fallback-model-a{0%{animation-timing-function:ease-in-out}8%{transform:translateX(-.8px);animation-timing-function:ease-in-out}16%{transform:translateX(.8px);animation-timing-function:ease-in-out}24%{transform:translateX(-.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:scale(.9)}60%{transform:scale(.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fallback-model .x{animation:pxi-fallback-model-x 1.1s}@keyframes pxi-fallback-model-x{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}8%{transform:scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{opacity:1}32%{transform:scale(1.3)}50%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fallback-model .l{animation:pxi-fallback-model-l 1.1s}@keyframes pxi-fallback-model-l{0%,12%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{stroke-dashoffset:-1;opacity:1}23%,34%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{opacity:1}54%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fallback-model .b{animation:pxi-fallback-model-b 1.1s}@keyframes pxi-fallback-model-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(.86)}46%{transform:scale(.86);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:translateY(1px) scale(1.05,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateY(-.4px) scale(1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fallback-model .s{animation:pxi-fallback-model-s 1.1s}@keyframes pxi-fallback-model-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(-90deg) scale(.2)}52%{transform:rotate(-90deg) scale(.2);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:rotate(6deg) scale(1.2)}92%{transform:none}}}.pxi-fallback-model [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFallbackModel = forwardRef(function IconFallbackModel2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-fallback-model", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-fallback-model ${className}` : "pxi pxi-fallback-model",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.25 5A2.75 2.75 0 0 1 5 2.25L8.25 2.25A2.75 2.75 0 0 1 11 5L11 8.25A2.75 2.75 0 0 1 8.25 11L5 11A2.75 2.75 0 0 1 2.25 8.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "x", d: "M5.1 5.1L8.1 8.1M8.1 5.1L5.1 8.1" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M14.5 6.6H15.9A1.7 1.7 0 0 1 17.6 8.3V9.4" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M13 15.75A2.75 2.75 0 0 1 15.75 13L19 13A2.75 2.75 0 0 1 21.75 15.75L21.75 19A2.75 2.75 0 0 1 19 21.75L15.75 21.75A2.75 2.75 0 0 1 13 19Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M17.4 14.7Q18.05 16.75 20.1 17.4Q18.05 18.05 17.4 20.1Q16.75 18.05 14.7 17.4Q16.75 16.75 17.4 14.7Z" })
        ]
      }
    )
  ] });
});
export {
  IconFallbackModel
};

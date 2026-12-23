/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-function-call{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-function-call *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-function-call .d{animation:pxi-function-call-d 1s}@keyframes pxi-function-call-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(3px);opacity:0}17%{transform:translateY(-10px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{opacity:1}42%{transform:translateY(1px) scale(1.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(-.8px) scale(1.5)}80%{transform:none}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-function-call .l{animation:pxi-function-call-l 1s}@keyframes pxi-function-call-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(-.9px)}38%{transform:translateX(-.9px);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateX(.8px)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-function-call .r{animation:pxi-function-call-r 1s}@keyframes pxi-function-call-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(.9px)}38%{transform:translateX(.9px);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateX(-.8px)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-function-call .f{animation:pxi-function-call-f 1s}@keyframes pxi-function-call-f{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(.4px) rotate(12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(-3deg)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-function-call .x{animation:pxi-function-call-x 1s}@keyframes pxi-function-call-x{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-function-call .f{transform-box:view-box;transform-origin:6.5px 13px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFunctionCall = forwardRef(function IconFunctionCall2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-function-call", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-function-call ${className}` : "pxi pxi-function-call",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M11.4 4.1C8.9 3 7.6 4.5 7.1 7.3L5.5 16.9C5 19.6 3.9 20.7 2 20" }),
          /* @__PURE__ */ jsx("path", { className: "x", d: "M4 10.5H10.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M15.25 7C13.3 10 13.3 16.5 15.25 19.5" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M20.1 7C22.05 10 22.05 16.5 20.1 19.5" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M17.4 13.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM17.7 13.25L17.71 13.25" })
        ]
      }
    )
  ] });
});
export {
  IconFunctionCall
};

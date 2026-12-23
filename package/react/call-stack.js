/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-call-stack{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-call-stack *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-call-stack .a{animation:pxi-call-stack-a 1s}@keyframes pxi-call-stack-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(-1.4px) rotate(-3deg);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translate(5px,-1.5px) rotate(-6deg);opacity:0}33%{transform:translate(-1px,-3.6px) rotate(6deg);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{opacity:1}54%{transform:translateY(.9px) rotate(0deg) scale(1.03,.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateY(-.5px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-call-stack .b{animation:pxi-call-stack-b 1s}@keyframes pxi-call-stack-b{0%,46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(.8px) scale(1.03,.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translateY(-.3px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-call-stack .c{animation:pxi-call-stack-c 1s}@keyframes pxi-call-stack-c{0%,50%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(.4px) scale(1.03,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCallStack = forwardRef(function IconCallStack2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-call-stack", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-call-stack ${className}` : "pxi pxi-call-stack",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M3 18.75A2 2 0 0 1 5 16.75L19 16.75A2 2 0 0 1 21 18.75L21 19.75A2 2 0 0 1 19 21.75L5 21.75A2 2 0 0 1 3 19.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M3 11.75A2 2 0 0 1 5 9.75L19 9.75A2 2 0 0 1 21 11.75L21 12.75A2 2 0 0 1 19 14.75L5 14.75A2 2 0 0 1 3 12.75Z" }),
          /* @__PURE__ */ jsxs("g", { className: "a", children: [
            /* @__PURE__ */ jsx("path", { d: "M3 4.75A2 2 0 0 1 5 2.75L19 2.75A2 2 0 0 1 21 4.75L21 5.75A2 2 0 0 1 19 7.75L5 7.75A2 2 0 0 1 3 5.75Z" }),
            /* @__PURE__ */ jsx("path", { d: "M6.75 5.25H11.5" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconCallStack
};

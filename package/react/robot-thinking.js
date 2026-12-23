/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-robot-thinking{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-robot-thinking *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-thinking .e{animation:pxi-robot-thinking-e 1.3s}@keyframes pxi-robot-thinking-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translate(-2px,-1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translate(0,-2.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translate(2px,-1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translate(1.2px,.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:translate(-1.4px,.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-thinking .h{animation:pxi-robot-thinking-h 1.3s}@keyframes pxi-robot-thinking-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-thinking .m{animation:pxi-robot-thinking-m 1.3s}@keyframes pxi-robot-thinking-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateX(-1.2px) scale(.6,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translateX(1.2px) scale(1.2,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-thinking .a{animation:pxi-robot-thinking-a 1.3s}@keyframes pxi-robot-thinking-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:scale(.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:scale(1.18)}40%{transform:scale(.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1.18)}68%{transform:scale(.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:none}}}.pxi-robot-thinking .h{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRobotThinking = forwardRef(function IconRobotThinking2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-robot-thinking", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-robot-thinking ${className}` : "pxi pxi-robot-thinking",
        children: /* @__PURE__ */ jsxs("g", { className: "h", children: [
          /* @__PURE__ */ jsx("path", { d: "M3 12.25A4.75 4.75 0 0 1 7.75 7.5L16.25 7.5A4.75 4.75 0 0 1 21 12.25L21 16.25A4.75 4.75 0 0 1 16.25 21L7.75 21A4.75 4.75 0 0 1 3 16.25Z" }),
          /* @__PURE__ */ jsx("path", { d: "M12 7.5V5" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M10.6 3.6a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M8.75 12.4V13.6M15.25 12.4V13.6" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M10.5 17.25H13.5" })
        ] })
      }
    )
  ] });
});
export {
  IconRobotThinking
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-robot-happy{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-robot-happy *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-happy .h{animation:pxi-robot-happy-h 1s}@keyframes pxi-robot-happy-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(.6px) scale(1.06,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(-2.2px) rotate(-5deg) scale(.97,1.05);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translateY(.4px) scale(1.05,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(-1.6px) rotate(5deg) scale(.98,1.03);animation-timing-function:cubic-bezier(.55,0,1,.45)}72%{transform:translateY(.3px) scale(1.03,.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-happy .e{animation:pxi-robot-happy-e 1s}@keyframes pxi-robot-happy-e{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:scale(1,.4)}30%{transform:scale(1.12,1.5)}44%{transform:scale(1,.6)}60%{transform:scale(1.1,1.4)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-happy .m{animation:pxi-robot-happy-m 1s}@keyframes pxi-robot-happy-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:scale(.8,.6)}30%{transform:scale(1.2,1.5)}44%{transform:scale(.95,.8)}60%{transform:scale(1.2,1.4)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-happy .a{animation:pxi-robot-happy-a 1s}@keyframes pxi-robot-happy-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateX(-1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateX(1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateX(-1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateX(1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-robot-happy .h{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRobotHappy = forwardRef(function IconRobotHappy2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-robot-happy", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-robot-happy ${className}` : "pxi pxi-robot-happy",
        children: /* @__PURE__ */ jsxs("g", { className: "h", children: [
          /* @__PURE__ */ jsx("path", { d: "M3 12.25A4.75 4.75 0 0 1 7.75 7.5L16.25 7.5A4.75 4.75 0 0 1 21 12.25L21 16.25A4.75 4.75 0 0 1 16.25 21L7.75 21A4.75 4.75 0 0 1 3 16.25Z" }),
          /* @__PURE__ */ jsx("path", { d: "M12 7.5V5" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M10.6 3.6a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M7.4 13.2A1.6 1.6 0 0 1 10.4 13.2M13.6 13.2A1.6 1.6 0 0 1 16.6 13.2" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M9.6 16.4A3.1 3.1 0 0 0 14.4 16.4" })
        ] })
      }
    )
  ] });
});
export {
  IconRobotHappy
};

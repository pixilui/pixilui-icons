/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-robot-love{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-robot-love *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-love .e{animation:pxi-robot-love-e 1s}@keyframes pxi-robot-love-e{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:scale(.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:scale(1.19)}42%{transform:scale(.75);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1.18)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-love .f{animation:pxi-robot-love-f 1s}@keyframes pxi-robot-love-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:scale(.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:scale(1.19)}42%{transform:scale(.75);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1.18)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-love .h{animation:pxi-robot-love-h 1s}@keyframes pxi-robot-love-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateY(.8px) scale(1.02,.95);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateY(-1.2px) rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translateY(.2px) rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateY(-1.2px) rotate(7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-love .a{animation:pxi-robot-love-a 1s}@keyframes pxi-robot-love-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateX(1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateX(-1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}.pxi-robot-love .h{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRobotLove = forwardRef(function IconRobotLove2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-robot-love", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-robot-love ${className}` : "pxi pxi-robot-love",
        children: /* @__PURE__ */ jsxs("g", { className: "h", children: [
          /* @__PURE__ */ jsx("path", { d: "M3 12.25A4.75 4.75 0 0 1 7.75 7.5L16.25 7.5A4.75 4.75 0 0 1 21 12.25L21 16.25A4.75 4.75 0 0 1 16.25 21L7.75 21A4.75 4.75 0 0 1 3 16.25Z" }),
          /* @__PURE__ */ jsx("path", { d: "M12 7.5V5" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M10.6 3.6a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M8.2 16.22C7.82 16.22 5.85 14.9 5.85 13.59C5.85 12.79 6.41 12.27 7.02 12.27C7.54 12.27 7.96 12.55 8.2 13.02C8.43 12.55 8.86 12.27 9.38 12.27C9.99 12.27 10.55 12.79 10.55 13.59C10.55 14.9 8.58 16.22 8.2 16.22Z" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M15.8 16.22C15.42 16.22 13.45 14.9 13.45 13.59C13.45 12.79 14.01 12.27 14.62 12.27C15.14 12.27 15.57 12.55 15.8 13.02C16.04 12.55 16.46 12.27 16.98 12.27C17.59 12.27 18.15 12.79 18.15 13.59C18.15 14.9 16.18 16.22 15.8 16.22Z" })
        ] })
      }
    )
  ] });
});
export {
  IconRobotLove
};

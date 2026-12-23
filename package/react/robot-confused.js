/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-robot-confused{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-robot-confused *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-confused .h{animation:pxi-robot-confused-h 1.2s}@keyframes pxi-robot-confused-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateX(-.4px) rotate(-13deg)}42%{transform:translateX(-.4px) rotate(-13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateX(.4px) rotate(11deg)}76%{transform:translateX(.4px) rotate(11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-confused .e{animation:pxi-robot-confused-e 1.2s}@keyframes pxi-robot-confused-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:scale(1.19)}42%{transform:scale(1.19);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(.6)}74%{transform:scale(.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-confused .f{animation:pxi-robot-confused-f 1.2s}@keyframes pxi-robot-confused-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:scale(.6,1)}42%{transform:scale(.6,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateY(-1px) scale(1.5,1)}74%{transform:translateY(-1px) scale(1.5,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-confused .m{animation:pxi-robot-confused-m 1.2s}@keyframes pxi-robot-confused-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1,-1);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(1,1.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-confused .a{animation:pxi-robot-confused-a 1.2s}@keyframes pxi-robot-confused-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateX(-1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-robot-confused .h{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRobotConfused = forwardRef(function IconRobotConfused2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-robot-confused", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-robot-confused ${className}` : "pxi pxi-robot-confused",
        children: /* @__PURE__ */ jsxs("g", { className: "h", children: [
          /* @__PURE__ */ jsx("path", { d: "M3 12.25A4.75 4.75 0 0 1 7.75 7.5L16.25 7.5A4.75 4.75 0 0 1 21 12.25L21 16.25A4.75 4.75 0 0 1 16.25 21L7.75 21A4.75 4.75 0 0 1 3 16.25Z" }),
          /* @__PURE__ */ jsx("path", { d: "M12 7.5V5" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M10.6 3.6a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M6.5 13a1.75 1.75 0 1 1 3.5 0a1.75 1.75 0 1 1 -3.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M15 13H17" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M9 17.4C10 16.4 11 16.4 12 17.2C13 18 14 18 15 17" })
        ] })
      }
    )
  ] });
});
export {
  IconRobotConfused
};

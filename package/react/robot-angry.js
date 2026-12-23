/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-robot-angry{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-robot-angry *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-angry .h{animation:pxi-robot-angry-h .95s}@keyframes pxi-robot-angry-h{0%{animation-timing-function:ease-in-out}8%{transform:translateX(-1.2px) rotate(-3deg);animation-timing-function:ease-in-out}16%{transform:translateX(1.2px) rotate(3deg);animation-timing-function:ease-in-out}24%{transform:translateX(-1.4px) rotate(-4deg);animation-timing-function:ease-in-out}32%{transform:translateX(1.4px) rotate(4deg);animation-timing-function:ease-in-out}40%{transform:translateX(-1.2px) rotate(-3deg);animation-timing-function:ease-in-out}48%{transform:scale(1.05,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(.98,1.04)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-angry .e{animation:pxi-robot-angry-e .95s}@keyframes pxi-robot-angry-e{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(1px) scale(1.14)}48%{transform:translateY(1.2px) scale(1.14);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-angry .a{animation:pxi-robot-angry-a .95s}@keyframes pxi-robot-angry-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateY(.8px) scale(.8)}48%{transform:translateY(.8px) scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(-2px) scale(1.2);animation-timing-function:cubic-bezier(.55,0,1,.45)}76%{transform:translateY(.5px) scale(.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:none}}}.pxi-robot-angry .h{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRobotAngry = forwardRef(function IconRobotAngry2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-robot-angry", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-robot-angry ${className}` : "pxi pxi-robot-angry",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "h", children: [
            /* @__PURE__ */ jsx("path", { d: "M3 12.25A4.75 4.75 0 0 1 7.75 7.5L16.25 7.5A4.75 4.75 0 0 1 21 12.25L21 16.25A4.75 4.75 0 0 1 16.25 21L7.75 21A4.75 4.75 0 0 1 3 16.25Z" }),
            /* @__PURE__ */ jsx("path", { d: "M12 7.5V5" }),
            /* @__PURE__ */ jsx("path", { className: "e", d: "M7.25 11.6L10.25 13M16.75 11.6L13.75 13" }),
            /* @__PURE__ */ jsx("path", { d: "M9.5 17.6A3 3 0 0 1 14.5 17.6" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M10.6 3.6a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconRobotAngry
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-robot-dog{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-robot-dog *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-dog .l{animation:pxi-robot-dog-l 1s}@keyframes pxi-robot-dog-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateY(-1px) rotate(22deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:rotate(-18deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateY(-1px) rotate(22deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(-18deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-dog .r{animation:pxi-robot-dog-r 1s}@keyframes pxi-robot-dog-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(-18deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateY(-1px) rotate(22deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(-18deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateY(-1px) rotate(22deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-dog .b{animation:pxi-robot-dog-b 1s}@keyframes pxi-robot-dog-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateY(-1px) rotate(-2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateY(.4px) rotate(1.5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateY(-1px) rotate(-2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateY(.4px) rotate(1.5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-dog .h{animation:pxi-robot-dog-h 1s}@keyframes pxi-robot-dog-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:rotate(7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-dog .t{animation:pxi-robot-dog-t 1s}@keyframes pxi-robot-dog-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{transform:rotate(-24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:rotate(18deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(-24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(18deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:none}}}.pxi-robot-dog .l{transform-box:view-box;transform-origin:7.25px 15px}.pxi-robot-dog .r{transform-box:view-box;transform-origin:14px 15px}.pxi-robot-dog .h{transform-box:view-box;transform-origin:16px 9px}.pxi-robot-dog .t{transform-box:view-box;transform-origin:4.5px 11px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRobotDog = forwardRef(function IconRobotDog2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-robot-dog", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-robot-dog ${className}` : "pxi pxi-robot-dog",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M4.5 11.45A2.2 2.2 0 0 1 6.7 9.25L14.3 9.25A2.2 2.2 0 0 1 16.5 11.45L16.5 12.8A2.2 2.2 0 0 1 14.3 15L6.7 15A2.2 2.2 0 0 1 4.5 12.8Z" }),
            /* @__PURE__ */ jsx("path", { className: "t", d: "M4.5 11L2.25 7.75" }),
            /* @__PURE__ */ jsxs("g", { className: "h", children: [
              /* @__PURE__ */ jsx("path", { d: "M15.25 5.8A1.8 1.8 0 0 1 17.05 4L19.95 4A1.8 1.8 0 0 1 21.75 5.8L21.75 7.2A1.8 1.8 0 0 1 19.95 9L17.05 9A1.8 1.8 0 0 1 15.25 7.2Z" }),
              /* @__PURE__ */ jsx("path", { d: "M15.9 8.6V9.4" }),
              /* @__PURE__ */ jsx("path", { d: "M18.95 6.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM19.25 6.5L19.26 6.5" })
            ] })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M7.25 15L5.25 18L7 21.25" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M14 15L12 18L13.75 21.25" })
        ]
      }
    )
  ] });
});
export {
  IconRobotDog
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-robot-off{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-robot-off *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-off .l{animation:pxi-robot-off-l .95s}@keyframes pxi-robot-off-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{stroke-dashoffset:-1;opacity:1}10.1%,36%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}37%{opacity:1}56%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-off .h{animation:pxi-robot-off-h .95s}@keyframes pxi-robot-off-h{0%{animation-timing-function:ease-in-out}8%{transform:translateX(-.9px) rotate(-2deg);animation-timing-function:ease-in-out}16%{transform:translateX(.9px) rotate(2deg);animation-timing-function:ease-in-out}24%{transform:translateX(-.9px) rotate(-2deg);animation-timing-function:ease-in-out}34%{transform:translateX(.4px)}44%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(1.4px) scale(1.04,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-off .e{animation:pxi-robot-off-e .95s}@keyframes pxi-robot-off-e{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(1,1.7)}44%{transform:scale(1,1.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1,.2)}72%{transform:scale(1,.2);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-off .a{animation:pxi-robot-off-a .95s}@keyframes pxi-robot-off-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(1.16)}44%{transform:scale(1.16);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(.4)}72%{transform:scale(.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:none}}}.pxi-robot-off [pathLength]{stroke-dasharray:1}.pxi-robot-off .h{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRobotOff = forwardRef(function IconRobotOff2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-robot-off", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-robot-off ${className}` : "pxi pxi-robot-off",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "h", children: [
            /* @__PURE__ */ jsx("path", { d: "M7.5 7.5H16.25A4.75 4.75 0 0 1 21 12.25V16.25C21 16.9 20.9 17.5 20.6 18.1M18 20.55C17.5 20.85 16.9 21 16.25 21H7.75A4.75 4.75 0 0 1 3 16.25V12.25C3 10.6 3.85 9.1 5.1 8.3M12 7.5V5" }),
            /* @__PURE__ */ jsx("path", { className: "e", d: "M8.75 13.25V15M15.25 12.6V13.4" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M10.6 3.6a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M2.5 4L20 21.5" })
        ]
      }
    )
  ] });
});
export {
  IconRobotOff
};

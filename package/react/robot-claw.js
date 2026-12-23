/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-robot-claw{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-robot-claw *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-claw .c{animation:pxi-robot-claw-c 1.2s}@keyframes pxi-robot-claw-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(-3px)}26%{transform:translateY(-3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translateY(.6px)}54%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:translateY(-1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-claw .l{animation:pxi-robot-claw-l 1.2s}@keyframes pxi-robot-claw-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(24deg)}42%{transform:rotate(24deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-claw .r{animation:pxi-robot-claw-r 1.2s}@keyframes pxi-robot-claw-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-24deg)}42%{transform:rotate(-24deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:rotate(5deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-claw .b{animation:pxi-robot-claw-b 1.2s}@keyframes pxi-robot-claw-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(2px)}54%{transform:translateY(2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:translateY(-1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}}.pxi-robot-claw .l{transform-box:view-box;transform-origin:9.5px 10.25px}.pxi-robot-claw .r{transform-box:view-box;transform-origin:14.5px 10.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRobotClaw = forwardRef(function IconRobotClaw2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-robot-claw", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-robot-claw ${className}` : "pxi pxi-robot-claw",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M12 1.75V6.5" }),
            /* @__PURE__ */ jsx("path", { d: "M8.25 7.9A1.4 1.4 0 0 1 9.65 6.5L14.35 6.5A1.4 1.4 0 0 1 15.75 7.9L15.75 8.85A1.4 1.4 0 0 1 14.35 10.25L9.65 10.25A1.4 1.4 0 0 1 8.25 8.85Z" }),
            /* @__PURE__ */ jsx("path", { className: "l", d: "M9.5 10.25L5.89 12.58A1.2 1.2 0 0 0 5.36 13.76L5.92 17.7A1.2 1.2 0 0 0 6.47 18.55L8.75 20" }),
            /* @__PURE__ */ jsx("path", { className: "r", d: "M14.5 10.25L18.11 12.58A1.2 1.2 0 0 1 18.64 13.76L18.08 17.7A1.2 1.2 0 0 1 17.53 18.55L15.25 20" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M9.4 17.25a2.6 2.6 0 1 1 5.2 0a2.6 2.6 0 1 1 -5.2 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconRobotClaw
};

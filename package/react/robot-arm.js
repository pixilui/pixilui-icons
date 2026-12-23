/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-robot-arm{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-robot-arm *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-arm .a{animation:pxi-robot-arm-a 1.1s}@keyframes pxi-robot-arm-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:rotate(18deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:rotate(3deg)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-arm .b{animation:pxi-robot-arm-b 1.1s}@keyframes pxi-robot-arm-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:rotate(26deg)}44%{transform:rotate(26deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:rotate(-18deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:rotate(3deg)}98%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-arm .c{animation:pxi-robot-arm-c 1.1s}@keyframes pxi-robot-arm-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:scale(1.3,1)}32%{transform:scale(1.3,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:scale(.6,1)}66%{transform:scale(.6,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRobotArm = forwardRef(function IconRobotArm2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-robot-arm", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-robot-arm ${className}` : "pxi pxi-robot-arm",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M3 21.25H12M5.25 21.25V19.5A2.25 2.25 0 0 1 9.75 19.5V21.25" }),
          /* @__PURE__ */ jsxs("g", { className: "a", children: [
            /* @__PURE__ */ jsx("path", { d: "M7.1 16.9L6.4 8.6" }),
            /* @__PURE__ */ jsx("path", { d: "M3.75 6a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" }),
            /* @__PURE__ */ jsxs("g", { className: "b", children: [
              /* @__PURE__ */ jsx("path", { d: "M8.6 5.2L16.25 5.75" }),
              /* @__PURE__ */ jsx("path", { d: "M16.2 6a1.2 1.2 0 1 1 2.4 0a1.2 1.2 0 1 1 -2.4 0Z" }),
              /* @__PURE__ */ jsx("g", { className: "c", children: /* @__PURE__ */ jsx("path", { d: "M17.4 7.25V9.5M17.4 9.5C15.6 9.75 14.6 11 14.75 13.25M17.4 9.5C19.2 9.75 20.2 11 20.05 13.25" }) })
            ] })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconRobotArm
};

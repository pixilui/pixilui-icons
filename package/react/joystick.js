/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-joystick{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-joystick *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-joystick .s{animation:pxi-joystick-s 1s}@keyframes pxi-joystick-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(-40deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:rotate(38deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(-22deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-joystick .m{animation:pxi-joystick-m 1s}@keyframes pxi-joystick-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-joystick .b{animation:pxi-joystick-b 1s}@keyframes pxi-joystick-b{0%,26%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translateY(1.8px)}44%{transform:none}50%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(1.8px)}72%{transform:none}}}.pxi-joystick .s{transform-box:view-box;transform-origin:12px 15.5px}.pxi-joystick .m{transform-box:view-box;transform-origin:12px 21.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconJoystick = forwardRef(function IconJoystick2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-joystick", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-joystick ${className}` : "pxi pxi-joystick",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "s", children: [
            /* @__PURE__ */ jsx("path", { d: "M8.9 5.75a3.1 3.1 0 1 1 6.2 0a3.1 3.1 0 1 1 -6.2 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M12 8.85V15.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M5.75 12.75H7.25" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M6.75 15.5H17.25A3.25 3.25 0 0 1 20.5 18.75A2.5 2.5 0 0 1 18 21.25H6A2.5 2.5 0 0 1 3.5 18.75A3.25 3.25 0 0 1 6.75 15.5Z" })
        ]
      }
    )
  ] });
});
export {
  IconJoystick
};

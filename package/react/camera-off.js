/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-camera-off{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-camera-off *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-camera-off .s{animation:pxi-camera-off-s .9s}@keyframes pxi-camera-off-s{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,22%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}23%{opacity:1}40%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-camera-off .a{animation:pxi-camera-off-a .9s}@keyframes pxi-camera-off-a{0%,32%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translate(2.2px,-2.2px) rotate(5deg)}54%{transform:translate(2.2px,-2.2px) rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-camera-off .b{animation:pxi-camera-off-b .9s}@keyframes pxi-camera-off-b{0%,32%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translate(-1.6px,1.6px) rotate(-4deg)}54%{transform:translate(-1.6px,1.6px) rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}}.pxi-camera-off [pathLength]{stroke-dasharray:1}.pxi-camera-off .a{transform-box:view-box;transform-origin:16px 10px}.pxi-camera-off .b{transform-box:view-box;transform-origin:8px 14px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCameraOff = forwardRef(function IconCameraOff2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-camera-off", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-camera-off ${className}` : "pxi pxi-camera-off",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M9 4.4A2.5 2.5 0 0 1 10.3 4H13.7A2.5 2.5 0 0 1 15.8 5.35L16.4 6.5H17.75A4 4 0 0 1 21.75 10.5V16" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M18.75 19.7H6.25A4 4 0 0 1 2.25 15.75V10.5A4 4 0 0 1 5.4 6.6M9.6 11.1A3.4 3.4 0 0 0 14.4 15.9" }),
          /* @__PURE__ */ jsx("path", { className: "s", pathLength: "1", d: "M3 3L21 21" })
        ]
      }
    )
  ] });
});
export {
  IconCameraOff
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cloud-off{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cloud-off *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cloud-off .l{animation:pxi-cloud-off-l .85s}@keyframes pxi-cloud-off-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,22%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}23%{opacity:1}42%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cloud-off .c{animation:pxi-cloud-off-c .85s}@keyframes pxi-cloud-off-c{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translate(1.8px,1.6px) rotate(4deg) scale(1.05,.9);animation-timing-function:ease-in-out}58%{transform:translate(-1px,-.8px) rotate(-3deg);animation-timing-function:ease-in-out}70%{transform:translateX(.5px) rotate(1.5deg);animation-timing-function:ease-in-out}84%{transform:none}}}.pxi-cloud-off [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCloudOff = forwardRef(function IconCloudOff2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cloud-off", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-cloud-off ${className}` : "pxi pxi-cloud-off",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M8.6 5.1A5.9 5.9 0 0 1 17.9 10.1A4.35 4.35 0 0 1 20.4 17M6 9.35A4.75 4.75 0 0 0 7 18.75H17" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M3.25 3.25L20.75 20.75" })
        ]
      }
    )
  ] });
});
export {
  IconCloudOff
};

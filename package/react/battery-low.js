/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-battery-low{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-battery-low *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-battery-low .l{animation:pxi-battery-low-l .95s}@keyframes pxi-battery-low-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:scale(1,.05)}26%{transform:scale(1,.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:scale(1,1.15);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(1,.05)}66%{transform:scale(1,.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:scale(1,1.1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-battery-low .b{animation:pxi-battery-low-b .95s}@keyframes pxi-battery-low-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(.9px) scale(1.02,.93);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateY(.9px) scale(1.02,.93);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-battery-low .l{transform-box:view-box;transform-origin:5.75px 14px}.pxi-battery-low .b{transform-box:view-box;transform-origin:12px 17.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBatteryLow = forwardRef(function IconBatteryLow2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-battery-low", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-battery-low ${className}` : "pxi pxi-battery-low",
        children: /* @__PURE__ */ jsxs("g", { className: "b", children: [
          /* @__PURE__ */ jsx("path", { d: "M1.75 10A3.5 3.5 0 0 1 5.25 6.5L15.75 6.5A3.5 3.5 0 0 1 19.25 10L19.25 14A3.5 3.5 0 0 1 15.75 17.5L5.25 17.5A3.5 3.5 0 0 1 1.75 14ZM22.25 10.75V13.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M5.75 10V14" })
        ] })
      }
    )
  ] });
});
export {
  IconBatteryLow
};

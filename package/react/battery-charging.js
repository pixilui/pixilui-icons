/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-battery-charging{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-battery-charging *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-battery-charging .z{animation:pxi-battery-charging-z .75s}@keyframes pxi-battery-charging-z{0%{stroke-dashoffset:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}17%,19%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{opacity:1}42%{stroke-dashoffset:0}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-battery-charging .b{animation:pxi-battery-charging-b .75s}@keyframes pxi-battery-charging-b{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(1.16)}72%{transform:scale(.97)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-battery-charging .l{animation:pxi-battery-charging-l .75s}@keyframes pxi-battery-charging-l{0%,38%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateX(-1.5px)}70%{transform:translateX(.35px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-battery-charging .r{animation:pxi-battery-charging-r .75s}@keyframes pxi-battery-charging-r{0%,38%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateX(1.5px)}70%{transform:translateX(-.35px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-battery-charging .t{animation:pxi-battery-charging-t .75s}@keyframes pxi-battery-charging-t{0%,46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(1px) scaleY(1.5)}80%{transform:none}}}.pxi-battery-charging [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBatteryCharging = forwardRef(function IconBatteryCharging2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-battery-charging", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-battery-charging ${className}` : "pxi pxi-battery-charging",
        children: [
          /* @__PURE__ */ jsx("g", { className: "l", children: /* @__PURE__ */ jsx("path", { d: "M6.9 17.6H5.4A3.65 3.65 0 0 1 1.75 13.95V10.05A3.65 3.65 0 0 1 5.4 6.4H8.1" }) }),
          /* @__PURE__ */ jsxs("g", { className: "r", children: [
            /* @__PURE__ */ jsx("path", { d: "M12.9 6.4H15.6A3.65 3.65 0 0 1 19.25 10.05V13.95A3.65 3.65 0 0 1 15.6 17.6H14.1" }),
            /* @__PURE__ */ jsx("path", { className: "t", d: "M22.25 10.5V13.5" })
          ] }),
          /* @__PURE__ */ jsx("g", { className: "b", children: /* @__PURE__ */ jsx("path", { className: "z", pathLength: "1", d: "M11.6 5.6L7.9 11.9A.6 .6 0 0 0 8.4 12.8H12.6A.6 .6 0 0 1 13.1 13.7L9.4 18.6" }) })
        ]
      }
    )
  ] });
});
export {
  IconBatteryCharging
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-floor-lamp{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-floor-lamp *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-floor-lamp .c{animation:pxi-floor-lamp-c 1s}@keyframes pxi-floor-lamp-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(1,2.1);animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{transform:scale(1,.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:scale(1,1.3)}56%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-floor-lamp .s{animation:pxi-floor-lamp-s 1s}@keyframes pxi-floor-lamp-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:rotate(5deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-floor-lamp .r{animation:pxi-floor-lamp-r 1s}@keyframes pxi-floor-lamp-r{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}8%{transform:translateY(-4px) scale(.3);opacity:0}28%{transform:translateY(-4px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{opacity:1}54%{transform:translateY(1px) scale(1.25)}74%{transform:none}}}.pxi-floor-lamp .c{transform-box:view-box;transform-origin:15.5px 10.5px}.pxi-floor-lamp .s{transform-box:view-box;transform-origin:12px 10.5px}.pxi-floor-lamp .r{transform-box:view-box;transform-origin:12px 14px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFloorLamp = forwardRef(function IconFloorLamp2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-floor-lamp", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-floor-lamp ${className}` : "pxi pxi-floor-lamp",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", d: "M8.6 2.75H15.4L19 10.5H5Z" }),
          /* @__PURE__ */ jsx("path", { d: "M12 10.5V21.25M8 21.25H16" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M15.5 10.5V13.75" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M4.5 14.25L3.5 16M19.5 14.25L20.5 16" })
        ]
      }
    )
  ] });
});
export {
  IconFloorLamp
};

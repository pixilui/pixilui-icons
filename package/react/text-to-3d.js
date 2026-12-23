/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-text-to-3d{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-text-to-3d *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-to-3d .t{animation:pxi-text-to-3d-t 1s}@keyframes pxi-text-to-3d-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(.8px) rotate(-14deg);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translate(7px,4px) rotate(70deg) scale(.4);opacity:0}37%,62%{transform:scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{opacity:1}82%{transform:scale(1.08)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-to-3d .w{animation:pxi-text-to-3d-w 1s}@keyframes pxi-text-to-3d-w{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,22%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}23%{opacity:1}46%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-to-3d .c{animation:pxi-text-to-3d-c 1s}@keyframes pxi-text-to-3d-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(-3px) scale(.7);opacity:0}34%{transform:translateY(-9px) scale(.6);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{opacity:1}54%{transform:translateY(.8px) scale(1.1,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(-1.2px) scale(.97,1.04)}88%{transform:none}}}.pxi-text-to-3d [pathLength]{stroke-dasharray:1}.pxi-text-to-3d .t{transform-box:view-box;transform-origin:6.5px 7.4px}.pxi-text-to-3d .c{transform-box:view-box;transform-origin:15.5px 21.6px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTextTo3d = forwardRef(function IconTextTo3d2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-text-to-3d", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-text-to-3d ${className}` : "pxi pxi-text-to-3d",
        children: [
          /* @__PURE__ */ jsx("path", { className: "t", d: "M2.75 5.5V3.5H10.25V5.5M6.5 3.5V11.25M5 11.25H8" }),
          /* @__PURE__ */ jsx("path", { className: "w", pathLength: "1", d: "M14 5.25H16A2.6 2.6 0 0 1 18.6 7.9" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M15.02 11.26A1 1 0 0 1 15.98 11.26L20.08 13.52A1 1 0 0 1 20.6 14.39L20.6 18.21A1 1 0 0 1 20.08 19.08L15.98 21.34A1 1 0 0 1 15.02 21.34L10.92 19.08A1 1 0 0 1 10.4 18.21L10.4 14.39A1 1 0 0 1 10.92 13.52ZM10.8 14L15.36 16.43A0.3 0.3 0 0 0 15.64 16.43L20.2 14M15.5 16.5L15.5 21.2" })
        ]
      }
    )
  ] });
});
export {
  IconTextTo3d
};

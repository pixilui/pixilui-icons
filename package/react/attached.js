/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-attached{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-attached *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is([data-state=shown],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-attached .c{animation:pxi-redraw .7s linear}:is([data-state=shown],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-attached .p{animation:pxi-attached-p .6s}@keyframes pxi-attached-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:rotate(-6deg) translateY(-1px)}65%{transform:rotate(2deg)}}@keyframes pxi-redraw{0%{stroke-dashoffset:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{opacity:1}40%{stroke-dashoffset:-1;opacity:0}41%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}to{stroke-dashoffset:0}}}.pxi-attached .c{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAttached = forwardRef(function IconAttached2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-attached", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-attached ${className}` : "pxi pxi-attached",
        children: [
          /* @__PURE__ */ jsx("g", { className: "p", children: /* @__PURE__ */ jsx("path", { d: "M14 2.5H15.5A4.25 4.25 0 0 1 19.75 6.75V17.25A4.25 4.25 0 0 1 15.5 21.5H8.5A4.25 4.25 0 0 1 4.25 17.25V13.75M12 16.75H15.5" }) }),
          /* @__PURE__ */ jsx("path", { className: "c", pathLength: "1", d: "M4.25 8V5.5A3.25 3.25 0 0 1 10.75 5.5V9.25A1.75 1.75 0 0 1 7.25 9.25V5.75" })
        ]
      }
    )
  ] });
});
export {
  IconAttached
};

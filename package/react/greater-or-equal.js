/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-greater-or-equal{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-greater-or-equal *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-greater-or-equal .a{animation:pxi-greater-or-equal-a .9s}@keyframes pxi-greater-or-equal-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:rotate(21deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:rotate(-6deg)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-greater-or-equal .b{animation:pxi-greater-or-equal-b .9s}@keyframes pxi-greater-or-equal-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:rotate(-21deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:rotate(6deg)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-greater-or-equal .c{animation:pxi-greater-or-equal-c .9s}@keyframes pxi-greater-or-equal-c{0%,28%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateY(-2px) scale(.8,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(.8px) scale(1.06,1)}78%{transform:none}}}.pxi-greater-or-equal .a{transform-box:view-box;transform-origin:18.5px 10px}.pxi-greater-or-equal .b{transform-box:view-box;transform-origin:18.5px 10px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGreaterOrEqual = forwardRef(function IconGreaterOrEqual2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-greater-or-equal", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-greater-or-equal ${className}` : "pxi pxi-greater-or-equal",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M5.5 4.5L18.5 10" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M18.5 10L5.5 15.5" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M5.5 20.5H18.5" })
        ]
      }
    )
  ] });
});
export {
  IconGreaterOrEqual
};

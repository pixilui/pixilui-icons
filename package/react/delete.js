/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-delete{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-delete *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-delete .l{animation:pxi-delete-lid .6s}@keyframes pxi-delete-lid{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateY(-3px) rotate(14deg)}62%{transform:translateY(.6px) rotate(-2deg)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-delete .i{animation:pxi-delete-in .6s}@keyframes pxi-delete-in{35%{transform:translateY(-1px)}62%{transform:translateY(.4px)}80%{transform:none}}}.pxi-delete .l{transform-origin:100% 100%}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDelete = forwardRef(function IconDelete2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-delete", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-delete ${className}` : "pxi pxi-delete",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M5 6.5L5.78 18.14A3.6 3.6 0 0 0 9.37 21.5L14.63 21.5A3.6 3.6 0 0 0 18.22 18.14L19 6.5" }),
          /* @__PURE__ */ jsx("path", { className: "i", d: "M10 11.25V16.5M14 11.25V16.5" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M3.25 6.5H20.75M8.25 6.5L8.9 4.35A2.6 2.6 0 0 1 11.4 2.5H12.6A2.6 2.6 0 0 1 15.1 4.35L15.75 6.5" })
        ]
      }
    )
  ] });
});
export {
  IconDelete
};

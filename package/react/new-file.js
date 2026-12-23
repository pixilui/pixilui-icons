/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-new-file{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-new-file *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is([data-state=added],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-new-file .x{animation:pxi-new-file-x .6s cubic-bezier(.3,1.35,.5,1)}@keyframes pxi-new-file-x{from{transform:rotate(-180deg) scale(0)}}:is([data-state=added],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-new-file .p{animation:pxi-new-file-p .6s}@keyframes pxi-new-file-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateY(1.4px) scale(.95)}65%{transform:translateY(-.4px)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconNewFile = forwardRef(function IconNewFile2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-new-file", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-new-file ${className}` : "pxi pxi-new-file",
        children: [
          /* @__PURE__ */ jsx("g", { className: "p", children: /* @__PURE__ */ jsx("path", { d: "M14 2.5H15.5A4.25 4.25 0 0 1 19.75 6.75V17.25A4.25 4.25 0 0 1 15.5 21.5H8.5A4.25 4.25 0 0 1 4.25 17.25V13.75" }) }),
          /* @__PURE__ */ jsx("g", { className: "x", children: /* @__PURE__ */ jsx("path", { d: "M3.25 6.5H10.75M7 2.75V10.25" }) })
        ]
      }
    )
  ] });
});
export {
  IconNewFile
};

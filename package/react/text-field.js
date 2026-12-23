/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-text-field{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-text-field *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-field .l{animation:pxi-draw .28s cubic-bezier(.23,1,.32,1) calc(var(--i)*160ms) both}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}}.pxi-text-field .l{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTextField = forwardRef(function IconTextField2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-text-field", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-text-field ${className}` : "pxi pxi-text-field",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M2.25 10A4 4 0 0 1 6.25 6L17.75 6A4 4 0 0 1 21.75 10L21.75 14A4 4 0 0 1 17.75 18L6.25 18A4 4 0 0 1 2.25 14Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "0" }, d: "M5.25 15L6.78 10.42A0.5 0.5 0 0 1 7.72 10.42L9.25 15" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "0" }, d: "M6 13L8.5 13" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "1" }, d: "M12.25 12V9H13.6A1.5 1.5 0 0 1 13.6 12H12.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "1" }, d: "M12.25 12V15H14A1.5 1.5 0 0 0 14 12H12.25" })
        ]
      }
    )
  ] });
});
export {
  IconTextField
};

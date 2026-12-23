/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-histogram{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-histogram *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-histogram .b{animation:pxi-histogram-b .6s calc(var(--i)*80ms)}@keyframes pxi-histogram-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:scale(1,.05)}28%{transform:scale(1,.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1,1.25)}82%{transform:scale(1,.95)}100%{transform:scale(1)}}}.pxi-histogram .b{transform-box:view-box;transform-origin:12px 17.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHistogram = forwardRef(function IconHistogram2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-histogram", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-histogram ${className}` : "pxi pxi-histogram",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M3 21H21" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "0" }, d: "M4.5 17.5L4.5 14.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "1" }, d: "M8.25 17.5L8.25 8" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "2" }, d: "M12 17.5L12 3.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "3" }, d: "M15.75 17.5L15.75 7" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "4" }, d: "M19.5 17.5L19.5 13" })
        ]
      }
    )
  ] });
});
export {
  IconHistogram
};

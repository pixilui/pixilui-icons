/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-text-columns{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-text-columns *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-columns .a{animation:pxi-text-columns-a .56s calc(var(--i)*60ms)}@keyframes pxi-text-columns-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:scale(0,1)}42%{transform:scale(0,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:scale(1.1,1)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-columns .b{animation:pxi-text-columns-b .56s calc(var(--i)*60ms)}@keyframes pxi-text-columns-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:scale(0,1)}42%{transform:scale(0,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:scale(1.1,1)}100%{transform:scale(1)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTextColumns = forwardRef(function IconTextColumns2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-text-columns", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-text-columns ${className}` : "pxi pxi-text-columns",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "0" }, d: "M3 4.5L10 4.5" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "1" }, d: "M3 9.5L10 9.5" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "2" }, d: "M3 14.5L10 14.5" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "3" }, d: "M3 19.5L10 19.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "3" }, d: "M14 4.5L21 4.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "4" }, d: "M14 9.5L21 9.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "5" }, d: "M14 14.5L21 14.5" })
        ]
      }
    )
  ] });
});
export {
  IconTextColumns
};

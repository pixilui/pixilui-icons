/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-summarize{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-summarize *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-summarize .t{animation:pxi-draw .24s cubic-bezier(.23,1,.32,1) calc(var(--i)*80ms) both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-summarize .k{animation:pxi-twinkle .55s calc(var(--i)*120ms + 280ms) both}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}@keyframes pxi-twinkle{0%{transform:scale(0) rotate(-90deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.15) rotate(8deg);animation-timing-function:ease-in-out}}}.pxi-summarize .t{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSummarize = forwardRef(function IconSummarize2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-summarize", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-summarize ${className}` : "pxi pxi-summarize",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M11 21.5L8.25 21.5A4.5 4.5 0 0 1 3.75 17L3.75 7A4.5 4.5 0 0 1 8.25 2.5L14.75 2.5A4.5 4.5 0 0 1 19.25 7L19.25 11.5" }),
          /* @__PURE__ */ jsx("path", { className: "t", pathLength: "1", style: { "--i": "0" }, d: "M7.75 7.25L15.25 7.25" }),
          /* @__PURE__ */ jsx("path", { className: "t", pathLength: "1", style: { "--i": "1" }, d: "M7.75 11.5L13 11.5" }),
          /* @__PURE__ */ jsx("path", { className: "t", pathLength: "1", style: { "--i": "2" }, d: "M7.75 15.75L10.75 15.75" }),
          /* @__PURE__ */ jsx("g", { className: "k", style: { "--i": "0" }, children: /* @__PURE__ */ jsx("path", { d: "M17.75 14Q18.71 17.04 21.75 18Q18.71 18.96 17.75 22Q16.79 18.96 13.75 18Q16.79 17.04 17.75 14Z" }) })
        ]
      }
    )
  ] });
});
export {
  IconSummarize
};

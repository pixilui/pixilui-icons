/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-vector-search{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-vector-search *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-vector-search .l{animation:pxi-vector-search-l 1.05s}@keyframes pxi-vector-search-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translate(-6.5px,-1px)}24%{transform:translate(-6.5px,-1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:translate(-4px,-7px)}50%{transform:translate(-4px,-7px);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:translate(3.4px,-5.6px)}76%{transform:translate(3.4px,-5.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-vector-search .p{animation:pxi-vector-search-p .4s calc(var(--i)*170ms)}@keyframes pxi-vector-search-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:scale(1.8)}100%{transform:scale(1)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconVectorSearch = forwardRef(function IconVectorSearch2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-vector-search", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-vector-search ${className}` : "pxi pxi-vector-search",
        children: [
          /* @__PURE__ */ jsx("path", { className: "p", style: { "--i": "0" }, d: "M4.2 11.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM4.5 11.75L4.51 11.75" }),
          /* @__PURE__ */ jsx("path", { className: "p", style: { "--i": "1" }, d: "M7.7 4.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM8 4.5L8.01 4.5" }),
          /* @__PURE__ */ jsx("path", { className: "p", style: { "--i": "2" }, d: "M16.2 5.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM16.5 5.5L16.51 5.5" }),
          /* @__PURE__ */ jsx("path", { d: "M5.2 18.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM5.5 18.5L5.51 18.5M20.7 11a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM21 11L21.01 11" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M8.5 12.75a4.25 4.25 0 1 1 8.5 0a4.25 4.25 0 1 1 -8.5 0ZM15.81 15.81L18.21 18.21M18.2 18.2L20.25 20.25" })
        ]
      }
    )
  ] });
});
export {
  IconVectorSearch
};

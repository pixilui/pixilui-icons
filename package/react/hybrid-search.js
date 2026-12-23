/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-hybrid-search{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-hybrid-search *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hybrid-search .a{animation:pxi-hybrid-search-a 1.05s}@keyframes pxi-hybrid-search-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateX(-1px)}34%{transform:translateX(-1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateX(5.7px)}66%{transform:translateX(5.7px);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hybrid-search .l{animation:pxi-hybrid-search-l 1.05s}@keyframes pxi-hybrid-search-l{0%,50%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:rotate(3deg) scale(1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hybrid-search .b{animation:pxi-hybrid-search-b 1.05s}@keyframes pxi-hybrid-search-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateX(.4px)}56%{transform:none}100%{transform:none}}}.pxi-hybrid-search .l{transform-box:view-box;transform-origin:14px 9.4px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHybridSearch = forwardRef(function IconHybridSearch2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-hybrid-search", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-hybrid-search ${className}` : "pxi pxi-hybrid-search",
        children: /* @__PURE__ */ jsxs("g", { className: "l", children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.25 9.4a6.15 6.15 0 1 1 12.3 0a6.15 6.15 0 1 1 -12.3 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M7.95 9.4a6.15 6.15 0 1 1 12.3 0a6.15 6.15 0 1 1 -12.3 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M18.45 13.75L21.75 20" })
        ] })
      }
    )
  ] });
});
export {
  IconHybridSearch
};

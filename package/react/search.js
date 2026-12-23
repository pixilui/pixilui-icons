/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-search{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-search *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-search .l{animation:pxi-search-o .8s}@keyframes pxi-search-o{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(1.18)}45%{transform:translate(-1.8px,-1.2px)}70%{transform:translate(1.6px,-.6px);animation-timing-function:cubic-bezier(.34,1.56,.64,1)}}:is([data-working],[aria-busy=true]) .pxi-search .l{animation:pxi-search-w 1.1s ease-in-out infinite}@keyframes pxi-search-w{25%{transform:translate(-1.6px,-1px)}50%{transform:translate(0,-2px)}75%{transform:translate(1.6px,-1px)}}}[data-pxi-paused] .pxi-search *{animation-play-state:paused!important}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSearch = forwardRef(function IconSearch2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-search", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-search ${className}` : "pxi pxi-search",
        children: /* @__PURE__ */ jsx("g", { className: "l", children: /* @__PURE__ */ jsx("path", { d: "M3.5 10.75a7.25 7.25 0 1 1 14.5 0a7.25 7.25 0 1 1 -14.5 0ZM16.25 16.25L20.75 20.75" }) })
      }
    )
  ] });
});
export {
  IconSearch
};

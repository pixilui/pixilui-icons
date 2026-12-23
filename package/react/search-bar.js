/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-search-bar{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-search-bar *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-search-bar .s{animation:pxi-search-bar-s 1.15s}@keyframes pxi-search-bar-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(8.4px,-.4px) rotate(18deg) scale(1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translate(7.4px,.4px) rotate(-14deg) scale(1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:translateX(-.5px) rotate(-6deg)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-search-bar .t{animation:pxi-search-bar-t 1.15s}@keyframes pxi-search-bar-t{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(2px) scale(.1,1);opacity:0}48%{transform:scale(.1,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{opacity:1}80%{transform:scale(1.12,1)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-search-bar .f{animation:pxi-search-bar-f 1.15s}@keyframes pxi-search-bar-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(.8px) scale(1.03,.95)}40%{transform:translateX(.8px) scale(1.03,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateX(-.4px)}84%{transform:none}}}.pxi-search-bar .t{transform-box:view-box;transform-origin:13px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSearchBar = forwardRef(function IconSearchBar2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-search-bar", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-search-bar ${className}` : "pxi pxi-search-bar",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2 12A5.5 5.5 0 0 1 7.5 6.5L16.5 6.5A5.5 5.5 0 0 1 22 12L22 12A5.5 5.5 0 0 1 16.5 17.5L7.5 17.5A5.5 5.5 0 0 1 2 12Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M5.5 11.6a1.9 1.9 0 1 1 3.8 0a1.9 1.9 0 1 1 -3.8 0ZM8.8 13L9.9 14.1" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M13 12H17.5" })
        ]
      }
    )
  ] });
});
export {
  IconSearchBar
};

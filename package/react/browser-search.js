/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-browser-search{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-browser-search *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-browser-search .l{animation:pxi-browser-search-l 1.05s}@keyframes pxi-browser-search-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translate(-9.4px,-1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translate(-1px,-3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translate(-8.6px,1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:translate(.6px,.5px)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-browser-search .w{animation:pxi-browser-search-w 1.05s}@keyframes pxi-browser-search-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scale(.97);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrowserSearch = forwardRef(function IconBrowserSearch2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-browser-search", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-browser-search ${className}` : "pxi pxi-browser-search",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "w", children: [
            /* @__PURE__ */ jsx("path", { d: "M10.5 20.5L7 20.5A4.5 4.5 0 0 1 2.5 16L2.5 8A4.5 4.5 0 0 1 7 3.5L17 3.5A4.5 4.5 0 0 1 21.5 8L21.5 10.5M2.5 9H21.5" }),
            /* @__PURE__ */ jsx("path", { d: "M5.7 6.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6 6.25L6.01 6.25M8.7 6.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9 6.25L9.01 6.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M13.1 16.4a3.5 3.5 0 1 1 7 0a3.5 3.5 0 1 1 -7 0ZM19.12 18.92L21.52 21.32" })
        ]
      }
    )
  ] });
});
export {
  IconBrowserSearch
};

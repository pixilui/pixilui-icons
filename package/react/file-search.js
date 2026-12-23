/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-file-search{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-file-search *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-search .l{animation:pxi-file-search-l .95s}@keyframes pxi-file-search-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translate(-6px,-4.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:translate(-2.6px,-4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translate(-7px,-.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:translate(.7px,.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}92%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFileSearch = forwardRef(function IconFileSearch2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-file-search", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-file-search ${className}` : "pxi pxi-file-search",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M10.5 21.5L8.5 21.5A4.25 4.25 0 0 1 4.25 17.25L4.25 6.75A4.25 4.25 0 0 1 8.5 2.5L12.75 2.5A1.2 1.2 0 0 1 13.6 2.85L19.4 8.65A1.2 1.2 0 0 1 19.75 9.5L19.75 11.25M13.25 2.75L13.25 7A2 2 0 0 0 15.25 9L19.5 9" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M12.8 16.4a3.6 3.6 0 1 1 7.2 0a3.6 3.6 0 1 1 -7.2 0ZM18.99 18.99L21.39 21.39" })
        ]
      }
    )
  ] });
});
export {
  IconFileSearch
};

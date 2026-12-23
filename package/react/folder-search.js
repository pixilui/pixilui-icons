/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-folder-search{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-folder-search *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-search .l{animation:pxi-folder-search-l .95s}@keyframes pxi-folder-search-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translate(-5.6px,1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:translate(-7.4px,-3.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translate(-2px,-4.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:translate(.6px,.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFolderSearch = forwardRef(function IconFolderSearch2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-folder-search", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-folder-search ${className}` : "pxi pxi-folder-search",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M10 20.25L6.75 20.25A4.25 4.25 0 0 1 2.5 16L2.5 7.35A3.35 3.35 0 0 1 5.85 4L8.54 4A1.4 1.4 0 0 1 9.62 4.5L11.34 6.57A1.2 1.2 0 0 0 12.26 7L17.5 7A4 4 0 0 1 21.5 11L21.5 11.5" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M12.8 16.2a3.6 3.6 0 1 1 7.2 0a3.6 3.6 0 1 1 -7.2 0ZM18.99 18.79L21.39 21.19" })
        ]
      }
    )
  ] });
});
export {
  IconFolderSearch
};

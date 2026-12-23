/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-database-search{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-database-search *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-search .l{animation:pxi-database-search-l 1.05s}@keyframes pxi-database-search-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translate(-6px,-11px)}28%{transform:translate(-6px,-11px);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translate(-8px,-4.6px)}52%{transform:translate(-8px,-4.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translate(-4px,1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-search .t{animation:pxi-database-search-t 1.05s}@keyframes pxi-database-search-t{0%,18%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(-1.6px)}46%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-search .m{animation:pxi-database-search-m 1.05s}@keyframes pxi-database-search-m{0%,42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(1.6px)}72%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDatabaseSearch = forwardRef(function IconDatabaseSearch2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-database-search", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-database-search ${className}` : "pxi pxi-database-search",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M4 5.5V18.5A8 3 0 0 0 11.25 21.5M20 5.5V10" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M4 12A8 3 0 0 0 10.5 14.95" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M4 5.5A8 3 0 1 1 20 5.5A8 3 0 1 1 4 5.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M13.2 16.6a3.4 3.4 0 1 1 6.8 0a3.4 3.4 0 1 1 -6.8 0ZM19.05 19.05L21.45 21.45" })
        ]
      }
    )
  ] });
});
export {
  IconDatabaseSearch
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-user-search{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-user-search *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-search .l{animation:pxi-user-search-l .95s}@keyframes pxi-user-search-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translate(-6.6px,1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translate(-5.9px,-9.2px)}58%{transform:translate(-5.9px,-9.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:translate(.4px,.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-search .h{animation:pxi-user-search-h .95s}@keyframes pxi-user-search-h{0%,38%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:scale(.88)}60%{transform:scale(.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:scale(1.03)}92%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconUserSearch = forwardRef(function IconUserSearch2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-user-search", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-user-search ${className}` : "pxi pxi-user-search",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.75 20.75C2.75 17 5.8 14.4 10 14.2" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M6.35 6.9a4.4 4.4 0 1 1 8.8 0a4.4 4.4 0 1 1 -8.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M13.1 16.6a3.5 3.5 0 1 1 7 0a3.5 3.5 0 1 1 -7 0ZM19.12 19.12L21.52 21.52" })
        ]
      }
    )
  ] });
});
export {
  IconUserSearch
};

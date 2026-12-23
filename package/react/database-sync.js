/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-database-sync{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-database-sync *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-sync .s{animation:pxi-database-sync-s .9s}@keyframes pxi-database-sync-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:rotate(-28deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(372deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:rotate(358deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-sync .t{animation:pxi-database-sync-t .9s}@keyframes pxi-database-sync-t{0%,20%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:translateY(-1.5px);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translateY(.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-sync .m{animation:pxi-database-sync-m .9s}@keyframes pxi-database-sync-m{0%,36%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(-1.1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}68%{transform:translateY(.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:none}}}.pxi-database-sync .s{transform-box:view-box;transform-origin:17.75px 17.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDatabaseSync = forwardRef(function IconDatabaseSync2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-database-sync", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-database-sync ${className}` : "pxi pxi-database-sync",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M4 5.5V18.5A8 3 0 0 0 11.25 21.5M20 5.5V11.5" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M4 12A8 3 0 0 0 12 15" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M4 5.5A8 3 0 1 1 20 5.5A8 3 0 1 1 4 5.5Z" }),
          /* @__PURE__ */ jsxs("g", { className: "s", children: [
            /* @__PURE__ */ jsx("path", { d: "M14.37 16.84A3.5 3.5 0 0 1 20.62 15.74M21.05 13.65L21.05 15.65A0.4 0.4 0 0 1 20.65 16.05L18.65 16.05" }),
            /* @__PURE__ */ jsx("path", { d: "M21.13 18.66A3.5 3.5 0 0 1 14.88 19.76M14.45 21.85L14.45 19.85A0.4 0.4 0 0 1 14.85 19.45L16.85 19.45" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconDatabaseSync
};

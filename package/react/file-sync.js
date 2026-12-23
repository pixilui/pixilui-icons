/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-file-sync{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-file-sync *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-sync .s{animation:pxi-file-sync-s .9s}@keyframes pxi-file-sync-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:rotate(28deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(-195deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:rotate(-177deg)}100%{transform:rotate(-180deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-sync .f{animation:pxi-file-sync-f .9s}@keyframes pxi-file-sync-f{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(.62);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:scale(1.08)}88%{transform:none}}}.pxi-file-sync .s{transform-box:view-box;transform-origin:12px 15.1px}.pxi-file-sync .f{transform-box:view-box;transform-origin:13.25px 9px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFileSync = forwardRef(function IconFileSync2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-file-sync", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-file-sync ${className}` : "pxi pxi-file-sync",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M4.25 6.75A4.25 4.25 0 0 1 8.5 2.5L12.75 2.5A1.2 1.2 0 0 1 13.6 2.85L19.4 8.65A1.2 1.2 0 0 1 19.75 9.5L19.75 17.25A4.25 4.25 0 0 1 15.5 21.5L8.5 21.5A4.25 4.25 0 0 1 4.25 17.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M13.25 2.75L13.25 7A2 2 0 0 0 15.25 9L19.5 9" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M8.91 14.27A3.2 3.2 0 0 1 14.62 13.26M15.09 15.93A3.2 3.2 0 0 1 9.38 16.94M15.3 11L15.3 13A0.4 0.4 0 0 1 14.9 13.4L12.9 13.4M8.7 19.2L8.7 17.2A0.4 0.4 0 0 1 9.1 16.8L11.1 16.8" })
        ]
      }
    )
  ] });
});
export {
  IconFileSync
};

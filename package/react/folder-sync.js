/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-folder-sync{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-folder-sync *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-sync .s{animation:pxi-folder-sync-s .9s}@keyframes pxi-folder-sync-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:rotate(-30deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(375deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:rotate(357deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-sync .f{animation:pxi-folder-sync-f .9s}@keyframes pxi-folder-sync-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:rotate(1.5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(1deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}}}.pxi-folder-sync .s{transform-box:view-box;transform-origin:12px 13.7px}.pxi-folder-sync .f{transform-box:view-box;transform-origin:12px 20.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFolderSync = forwardRef(function IconFolderSync2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-folder-sync", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-folder-sync ${className}` : "pxi pxi-folder-sync",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.5 7.35A3.35 3.35 0 0 1 5.85 4L8.54 4A1.4 1.4 0 0 1 9.62 4.5L11.34 6.57A1.2 1.2 0 0 0 12.26 7L17.5 7A4 4 0 0 1 21.5 11L21.5 16A4.25 4.25 0 0 1 17.25 20.25L6.75 20.25A4.25 4.25 0 0 1 2.5 16Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M8.72 12.82A3.4 3.4 0 0 1 14.79 11.75M15.28 14.58A3.4 3.4 0 0 1 9.21 15.65M15.3 9.6L15.3 11.6A0.4 0.4 0 0 1 14.9 12L12.9 12M8.7 17.8L8.7 15.8A0.4 0.4 0 0 1 9.1 15.4L11.1 15.4" })
        ]
      }
    )
  ] });
});
export {
  IconFolderSync
};

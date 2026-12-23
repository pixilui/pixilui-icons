/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-folder-favorite{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-folder-favorite *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-favorite .h{animation:pxi-folder-favorite-h .9s}@keyframes pxi-folder-favorite-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:scale(.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:scale(1.25)}42%{transform:scale(.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(1.16)}78%{transform:scale(.98)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-favorite .f{animation:pxi-folder-favorite-f .9s}@keyframes pxi-folder-favorite-f{0%,14%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:scale(1.03)}44%{transform:scale(.99);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1.02)}80%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFolderFavorite = forwardRef(function IconFolderFavorite2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-folder-favorite", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-folder-favorite ${className}` : "pxi pxi-folder-favorite",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.5 7.35A3.35 3.35 0 0 1 5.85 4L8.54 4A1.4 1.4 0 0 1 9.62 4.5L11.34 6.57A1.2 1.2 0 0 0 12.26 7L17.5 7A4 4 0 0 1 21.5 11L21.5 16A4.25 4.25 0 0 1 17.25 20.25L6.75 20.25A4.25 4.25 0 0 1 2.5 16Z" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M12 17.15C11.38 17.15 8.1 14.97 8.1 12.79C8.1 11.46 9.04 10.6 10.05 10.6C10.91 10.6 11.61 11.07 12 11.85C12.39 11.07 13.09 10.6 13.95 10.6C14.96 10.6 15.9 11.46 15.9 12.79C15.9 14.97 12.62 17.15 12 17.15Z" })
        ]
      }
    )
  ] });
});
export {
  IconFolderFavorite
};

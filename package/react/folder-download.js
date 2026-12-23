/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-folder-download{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-folder-download *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-download .a{animation:pxi-folder-download-a .9s}@keyframes pxi-folder-download-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(6px) scale(.6);opacity:0}19%,24%{transform:translateY(-10px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{opacity:1}44%{transform:translateY(1.8px) scale(1.08,.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(-1px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-download .f{animation:pxi-folder-download-f .9s}@keyframes pxi-folder-download-f{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(1.1,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(.96,1.06)}82%{transform:none}}}.pxi-folder-download .f{transform-box:view-box;transform-origin:12px 20.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFolderDownload = forwardRef(function IconFolderDownload2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-folder-download", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-folder-download ${className}` : "pxi pxi-folder-download",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.5 7.35A3.35 3.35 0 0 1 5.85 4L8.54 4A1.4 1.4 0 0 1 9.62 4.5L11.34 6.57A1.2 1.2 0 0 0 12.26 7L17.5 7A4 4 0 0 1 21.5 11L21.5 16A4.25 4.25 0 0 1 17.25 20.25L6.75 20.25A4.25 4.25 0 0 1 2.5 16Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12 10.55L12 16.8M9.4 14.45L11.36 16.41A0.9 0.9 0 0 0 12.64 16.41L14.6 14.45" })
        ]
      }
    )
  ] });
});
export {
  IconFolderDownload
};

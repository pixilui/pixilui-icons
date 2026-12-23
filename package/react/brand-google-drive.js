/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-google-drive{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-google-drive *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-google-drive .r{animation:pxi-brand-google-drive-r 1.05s}@keyframes pxi-brand-google-drive-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(1.5px,-.9px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translate(-.3px,.2px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-google-drive .l{animation:pxi-brand-google-drive-l 1.05s}@keyframes pxi-brand-google-drive-l{0%,7%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}35%{transform:translate(-1.6px,-.5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateX(.3px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-google-drive .b{animation:pxi-brand-google-drive-b 1.05s}@keyframes pxi-brand-google-drive-b{0%,14%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:translateY(1.7px);animation-timing-function:cubic-bezier(.45,0,.2,1)}73%{transform:translateY(-.3px)}97%{transform:none}}}.pxi-brand-google-drive path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-google-drive path{fill:var(--c)}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandGoogleDrive = forwardRef(function IconBrandGoogleDrive2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-google-drive", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-google-drive ${className}` : "pxi pxi-brand-google-drive",
        children: [
          /* @__PURE__ */ jsx("path", { className: "r", style: { "--c": "#FFBA00" }, d: "M12.01 3.24C10.27 3.24 8.88 3.25 8.89 3.28C8.9 3.29 10.31 5.78 12.03 8.79L15.17 14.27H18.3C20.04 14.27 21.43 14.26 21.42 14.23C21.42 14.22 20 11.73 18.27 8.72L15.14 3.24Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--c": "#00AC47" }, d: "M8.04 4.68A658.19 658.22 0 0 0 5.02 9.95L2 15.22L3.58 17.97L5.15 20.72L8.16 15.44L11.18 10.17L9.61 7.43C8.75 5.92 8.05 4.68 8.04 4.68Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--c": "#4285F4" }, d: "M9.92 15.22L9.76 15.51C9.66 15.68 8.96 16.91 8.19 18.25A353.28 353.29 0 0 1 6.77 20.73C6.77 20.75 9.47 20.76 12.79 20.76H18.83L20.33 18.13C21.15 16.69 21.87 15.44 21.91 15.36L22 15.22H15.96Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandGoogleDrive
};

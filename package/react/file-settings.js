/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-file-settings{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-file-settings *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-settings .g{animation:pxi-file-settings-g 1s}@keyframes pxi-file-settings-g{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:rotate(-50deg) scale(.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(330deg) scale(1.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:rotate(303deg)}95%{transform:rotate(308.57deg)}100%{transform:rotate(308.57deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-settings .p{animation:pxi-file-settings-p 1s}@keyframes pxi-file-settings-p{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(2deg)}90%{transform:none}}}.pxi-file-settings .g{transform-box:view-box;transform-origin:17.25px 17.25px}.pxi-file-settings .p{transform-box:view-box;transform-origin:10px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFileSettings = forwardRef(function IconFileSettings2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-file-settings", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-file-settings ${className}` : "pxi pxi-file-settings",
        children: [
          /* @__PURE__ */ jsx("path", { className: "p", d: "M10.5 21.5L8.5 21.5A4.25 4.25 0 0 1 4.25 17.25L4.25 6.75A4.25 4.25 0 0 1 8.5 2.5L12.75 2.5A1.2 1.2 0 0 1 13.6 2.85L19.4 8.65A1.2 1.2 0 0 1 19.75 9.5L19.75 11.25M13.25 2.75L13.25 7A2 2 0 0 0 15.25 9L19.5 9" }),
          /* @__PURE__ */ jsxs("g", { className: "g", children: [
            /* @__PURE__ */ jsx("path", { d: "M15.99 14.14A0.6 0.6 0 0 0 16.33 13.62L16.34 13.31A0.7 0.7 0 0 1 17.04 12.63L17.46 12.63A0.7 0.7 0 0 1 18.16 13.31L18.17 13.62A0.6 0.6 0 0 0 18.51 14.14L18.9 14.33A0.6 0.6 0 0 0 19.51 14.27L19.77 14.08A0.7 0.7 0 0 1 20.73 14.21L20.99 14.53A0.7 0.7 0 0 1 20.9 15.5L20.66 15.71A0.6 0.6 0 0 0 20.47 16.29L20.56 16.72A0.6 0.6 0 0 0 20.99 17.16L21.3 17.24A0.7 0.7 0 0 1 21.8 18.07L21.7 18.48A0.7 0.7 0 0 1 20.89 19.01L20.58 18.95A0.6 0.6 0 0 0 20 19.17L19.73 19.51A0.6 0.6 0 0 0 19.65 20.12L19.78 20.41A0.7 0.7 0 0 1 19.44 21.32L19.07 21.5A0.7 0.7 0 0 1 18.14 21.2L18 20.92A0.6 0.6 0 0 0 17.47 20.6L17.03 20.6A0.6 0.6 0 0 0 16.5 20.92L16.36 21.2A0.7 0.7 0 0 1 15.43 21.5L15.06 21.32A0.7 0.7 0 0 1 14.72 20.41L14.85 20.12A0.6 0.6 0 0 0 14.77 19.51L14.5 19.17A0.6 0.6 0 0 0 13.92 18.95L13.61 19.01A0.7 0.7 0 0 1 12.8 18.48L12.7 18.07A0.7 0.7 0 0 1 13.2 17.24L13.51 17.16A0.6 0.6 0 0 0 13.94 16.72L14.03 16.29A0.6 0.6 0 0 0 13.84 15.71L13.6 15.5A0.7 0.7 0 0 1 13.51 14.53L13.77 14.21A0.7 0.7 0 0 1 14.73 14.08L14.99 14.27A0.6 0.6 0 0 0 15.6 14.33Z" }),
            /* @__PURE__ */ jsx("path", { d: "M16.15 17.25a1.1 1.1 0 1 1 2.2 0a1.1 1.1 0 1 1 -2.2 0Z" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconFileSettings
};

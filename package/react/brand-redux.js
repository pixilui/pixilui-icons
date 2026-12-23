/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-redux{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-redux *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-redux .w{animation:pxi-brand-redux-w 1.2s}@keyframes pxi-brand-redux-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:rotate(371deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:rotate(358deg)}96%{transform:rotate(360deg)}100%{transform:rotate(360deg)}}}.pxi-brand-redux .w{transform-box:view-box;transform-origin:12px 13px}.pxi-brand-redux path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-redux path{fill:#764ABC}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandRedux = forwardRef(function IconBrandRedux2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-redux", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-brand-redux ${className}` : "pxi pxi-brand-redux",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M15.86 15.75C16.59 15.69 17.15 15.05 17.11 14.29C17.07 13.53 16.45 12.92 15.69 12.92H15.64A1.43 1.43 0 0 0 14.26 14.39C14.29 14.79 14.45 15.12 14.68 15.35C13.8 17.05 12.49 18.3 10.5 19.35C9.17 20.05 7.76 20.31 6.38 20.12C5.24 19.96 4.34 19.45 3.79 18.63C2.96 17.38 2.89 16.03 3.58 14.68C4.08 13.71 4.82 12.99 5.32 12.64A8.33 8.33 0 0 1 4.97 11.36C1.28 14.01 1.65 17.63 2.78 19.34C3.61 20.59 5.32 21.38 7.2 21.38C7.7 21.38 8.22 21.35 8.73 21.22C11.98 20.6 14.44 18.65 15.85 15.78ZM20.32 12.63C18.39 10.36 15.54 9.11 12.29 9.11H11.87C11.65 8.65 11.17 8.36 10.62 8.36H10.58C9.79 8.36 9.18 9.04 9.21 9.82C9.23 10.57 9.87 11.2 10.63 11.2H10.69A1.41 1.41 0 0 0 11.94 10.32H12.4C14.33 10.32 16.15 10.88 17.81 11.98C19.08 12.82 20 13.92 20.51 15.23C20.96 16.3 20.93 17.35 20.47 18.23C19.76 19.6 18.56 20.32 16.97 20.32C15.97 20.32 15 20.01 14.5 19.79C14.2 20.04 13.7 20.45 13.34 20.7C14.44 21.2 15.55 21.48 16.62 21.48C19.06 21.48 20.87 20.11 21.56 18.79C22.3 17.29 22.24 14.77 20.33 12.61ZM7.41 16.2C7.43 16.95 8.07 17.58 8.83 17.58H8.88A1.41 1.41 0 0 0 10.26 16.1C10.26 15.35 9.61 14.73 8.84 14.73H8.79C8.74 14.73 8.67 14.73 8.61 14.75C7.57 13.01 7.13 11.13 7.3 9.11C7.4 7.59 7.9 6.26 8.79 5.16C9.54 4.23 10.95 3.76 11.92 3.74C14.61 3.69 15.74 7.05 15.82 8.39L17.07 8.76C16.78 4.66 14.24 2.52 11.8 2.52C9.52 2.52 7.41 4.18 6.56 6.61C5.4 9.86 6.16 12.98 7.58 15.48C7.46 15.64 7.38 15.93 7.41 16.2" })
      }
    )
  ] });
});
export {
  IconBrandRedux
};

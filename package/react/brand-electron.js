/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-electron{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-electron *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-electron .w{animation:pxi-brand-electron-w 1.2s}@keyframes pxi-brand-electron-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(372deg)}84%{transform:rotate(357deg)}96%{transform:rotate(360deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-electron .c{animation:pxi-brand-electron-c 1.2s}@keyframes pxi-brand-electron-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:scale(1.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}}.pxi-brand-electron .w{transform-box:view-box;transform-origin:12.1px 12.9px}.pxi-brand-electron path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-electron path{fill:#47848F}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandElectron = forwardRef(function IconBrandElectron2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-electron", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-electron ${className}` : "pxi pxi-brand-electron",
        children: /* @__PURE__ */ jsxs("g", { className: "w", children: [
          /* @__PURE__ */ jsx("path", { className: "o", d: "M12.01 2A1.28 1.28 0 1 0 13.15 3.87C15 4.93 16.35 8.43 16.35 12.51C16.35 14.23 16.11 15.89 15.67 17.31A.27 .27 0 0 0 15.84 17.65A.27 .27 0 0 0 16.18 17.47C16.64 15.99 16.89 14.29 16.89 12.51C16.89 8.18 15.41 4.44 13.29 3.34L13.29 3.28A1.28 1.28 0 0 0 12.01 2M12.01 2.54A.75 .75 0 1 1 12.01 4.03A.75 .75 0 1 1 12.01 2.54M7.44 6.12C5.71 6.13 4.4 6.68 3.78 7.75C3.17 8.81 3.34 10.22 4.21 11.73A.27 .27 0 0 0 4.67 11.47C3.89 10.11 3.74 8.89 4.25 8.02C4.93 6.83 6.77 6.39 9.19 6.83A.27 .27 0 0 0 9.28 6.3A10 10 0 0 0 7.44 6.12M16.65 6.14A.27 .27 0 0 0 16.64 6.67C18.17 6.69 19.27 7.17 19.77 8.03C20.45 9.21 19.92 11.02 18.33 12.89A.27 .27 0 0 0 18.37 13.27A.27 .27 0 0 0 18.74 13.24C20.45 11.22 21.05 9.18 20.23 7.76C19.63 6.71 18.35 6.16 16.65 6.14M14.4 6.38A.25 .25 0 0 0 14.35 6.39C12.8 6.72 11.15 7.37 9.57 8.28C5.76 10.48 3.24 13.69 3.44 16.09A1.28 1.28 0 0 0 4.06 18.49A1.28 1.28 0 0 0 4.06 15.93Q4.01 15.93 3.96 15.93C3.88 13.8 6.25 10.82 9.84 8.75C11.37 7.86 12.97 7.23 14.46 6.91A.27 .27 0 0 0 14.4 6.38M4.06 16.46A.75 .75 0 1 1 4.06 17.96A.75 .75 0 1 1 4.06 16.46M5.78 13.12A.27 .27 0 0 0 5.58 13.19A.27 .27 0 0 0 5.57 13.57C6.62 14.73 8 15.81 9.56 16.72C13.24 18.84 17.15 19.46 19.2 18.25A1.28 1.28 0 0 0 19.94 18.49A1.28 1.28 0 1 0 18.83 17.84C16.96 18.86 13.3 18.26 9.83 16.26C8.31 15.38 6.98 14.32 5.96 13.2A.27 .27 0 0 0 5.78 13.12M19.94 16.46A.75 .75 0 1 1 19.94 17.96A.75 .75 0 0 1 19.45 17.77L19.45 17.77A.25 .25 0 0 0 19.37 17.69A.75 .75 0 0 1 19.94 16.46M8.27 17.61A.27 .27 0 0 0 8 17.96C8.9 20.46 10.36 22 12.01 22C13.21 22 14.32 21.18 15.19 19.74A.27 .27 0 0 0 15.09 19.37A.27 .27 0 0 0 14.73 19.47C13.95 20.76 12.99 21.46 12.01 21.46C10.64 21.46 9.34 20.09 8.51 17.78A.27 .27 0 0 0 8.27 17.61" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M12 11.58A.83 .83 0 0 0 11.81 11.6A.93 .93 0 1 0 12 11.58" })
        ] })
      }
    )
  ] });
});
export {
  IconBrandElectron
};

/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-postgres{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-postgres *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-postgres .h{animation:pxi-brand-postgres-h 1.2s}@keyframes pxi-brand-postgres-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(-.4px) rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translateY(.6px) rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-postgres .e{animation:pxi-brand-postgres-e 1.2s}@keyframes pxi-brand-postgres-e{0%,24%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:scale(1,.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:none}}}.pxi-brand-postgres .h{transform-box:view-box;transform-origin:12px 21px}.pxi-brand-postgres path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-postgres path{fill:#4169E1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandPostgres = forwardRef(function IconBrandPostgres2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-postgres", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-postgres ${className}` : "pxi pxi-brand-postgres",
        children: /* @__PURE__ */ jsxs("g", { className: "h", children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M21.63 14.27A.42 .42 0 0 0 21.59 14.17Q21.41 13.84 20.75 13.98C19.37 14.26 18.84 14.09 18.64 13.96C19.76 12.25 20.68 10.19 21.18 8.27C21.4 7.39 21.84 5.33 21.28 4.33A1.33 1.33 0 0 0 21.15 4.13C20.08 2.76 18.5 2.02 16.59 2C15.35 1.99 14.28 2.29 14 2.4A8.33 8.33 0 0 0 13.57 2.33A6.67 6.67 0 0 0 12.47 2.23C11.49 2.21 10.64 2.45 9.93 2.93C9.22 2.66 5.94 1.55 3.91 2.99C2.78 3.79 2.26 5.23 2.36 7.25C2.39 7.94 2.78 10.03 3.39 12.04Q3.97 13.92 4.59 15.03Q5.28 16.27 6.02 16.52C6.39 16.64 6.96 16.64 7.57 15.91A46.67 46.67 0 0 1 9.19 14.07C9.55 14.27 9.94 14.37 10.34 14.38V14.39A9.17 9.17 0 0 0 10.14 14.64C9.86 15 9.8 15.08 8.89 15.26C8.63 15.32 7.94 15.46 7.93 15.94A.5 .5 0 0 0 8.01 16.21C8.2 16.56 8.78 16.72 8.86 16.74C9.97 17.02 10.94 16.82 11.67 16.17C11.65 18.03 11.73 19.86 11.95 20.41C12.14 20.87 12.59 22 14.01 22Q14.32 22 14.7 21.92C16.19 21.6 16.83 20.95 17.08 19.5C17.21 18.78 17.42 17.1 17.53 16.08C17.54 16.02 17.56 15.98 17.58 15.97C17.58 15.97 17.64 15.93 17.93 15.99L17.97 16L18.18 16.02L18.19 16.02C18.9 16.05 19.79 15.9 20.3 15.66C20.84 15.41 21.81 14.8 21.63 14.27M3.98 11.9C3.36 9.87 2.99 7.83 2.97 7.25C2.87 5.44 3.31 4.19 4.27 3.51C5.8 2.43 8.3 3.06 9.36 3.4L9.35 3.41C7.66 5.11 7.7 8.02 7.71 8.2C7.71 8.27 7.71 8.37 7.72 8.5C7.75 8.99 7.8 9.9 7.66 10.93C7.53 11.89 7.82 12.83 8.47 13.51Q8.57 13.61 8.68 13.7C8.39 14.01 7.76 14.7 7.09 15.5C6.62 16.07 6.29 15.96 6.19 15.93C5.86 15.82 5.51 15.44 5.16 14.82C4.76 14.12 4.35 13.13 3.98 11.9M8.98 16.14A1.33 1.33 0 0 1 8.62 15.99C8.7 15.96 8.82 15.91 9.02 15.87C10.09 15.65 10.26 15.5 10.62 15.04A6.67 6.67 0 0 1 10.93 14.67A.33 .33 0 0 0 10.99 14.56C11.13 14.44 11.21 14.47 11.35 14.53C11.48 14.58 11.61 14.74 11.66 14.92C11.68 15.01 11.71 15.17 11.62 15.29C10.87 16.35 9.77 16.33 8.98 16.14M10.73 12.81L10.68 12.93C10.57 13.23 10.47 13.5 10.41 13.77C9.85 13.76 9.31 13.53 8.9 13.1C8.37 12.55 8.14 11.79 8.24 11.01C8.4 9.92 8.34 8.97 8.31 8.46L8.3 8.28C8.55 8.06 9.69 7.45 10.5 7.64C10.87 7.72 11.1 7.98 11.19 8.41C11.68 10.66 11.26 11.6 10.92 12.36A7.5 7.5 0 0 0 10.73 12.81M16.86 16.62Q16.84 16.84 16.81 17.12L16.69 17.48A.33 .33 0 0 0 16.68 17.57C16.67 17.97 16.63 18.12 16.58 18.3A4 4 0 0 0 16.43 19.18C16.34 20.36 15.7 21.04 14.42 21.31C13.15 21.58 12.93 20.9 12.73 20.29A5.83 5.83 0 0 0 12.67 20.1C12.49 19.62 12.51 18.93 12.54 17.98C12.55 17.51 12.52 16.39 12.26 15.77Q12.27 15.4 12.28 15.03A.33 .33 0 0 0 12.26 14.93A1.67 1.67 0 0 0 12.23 14.76C12.13 14.4 11.88 14.1 11.58 13.98C11.46 13.93 11.24 13.84 10.98 13.91C11.04 13.68 11.13 13.42 11.24 13.14L11.28 13.02C11.33 12.88 11.39 12.75 11.46 12.6C11.81 11.81 12.3 10.73 11.77 8.29C11.58 7.37 10.91 6.92 9.91 7.03C9.31 7.09 8.76 7.33 8.49 7.47A5 5 0 0 0 8.33 7.56C8.4 6.64 8.69 4.91 9.77 3.82A3.33 3.33 0 0 1 10.02 3.59A.29 .29 0 0 0 10.15 3.54C10.77 3.06 11.56 2.83 12.48 2.85Q12.99 2.85 13.46 2.91C15.08 3.21 16.16 4.12 16.82 4.9C17.5 5.7 17.87 6.51 18.01 6.94C16.91 6.83 16.16 7.05 15.78 7.59C14.95 8.78 16.23 11.07 16.85 12.17C16.96 12.38 17.06 12.55 17.09 12.62C17.29 13.11 17.55 13.43 17.74 13.67C17.8 13.74 17.85 13.81 17.9 13.87C17.56 13.97 16.96 14.19 17.02 15.31A29.17 29.17 0 0 1 16.95 15.99C16.91 16.16 16.89 16.37 16.86 16.62M17.61 15.27C17.57 14.58 17.83 14.51 18.1 14.43L18.22 14.4A.83 .83 0 0 0 18.33 14.48C18.8 14.8 19.65 14.83 20.83 14.59C20.66 14.74 20.4 14.93 20.04 15.1C19.7 15.25 19.13 15.37 18.58 15.4C17.98 15.43 17.68 15.33 17.61 15.27M18.08 7.55A5.83 5.83 0 0 1 17.99 8.38C17.95 8.68 17.9 8.99 17.89 9.36C17.88 9.73 17.92 10.1 17.97 10.47C18.05 11.21 18.15 11.97 17.79 12.72A3.33 3.33 0 0 1 17.64 12.4A6.67 6.67 0 0 0 17.37 11.89C16.85 10.97 15.65 8.81 16.27 7.93C16.58 7.48 17.38 7.46 18.08 7.55M18.27 13.39L18.2 13.3L18.17 13.27C18.78 12.27 18.66 11.28 18.55 10.4C18.51 10.04 18.47 9.7 18.48 9.38C18.49 9.04 18.53 8.75 18.58 8.47C18.63 8.13 18.69 7.77 18.67 7.35A.5 .5 0 0 0 18.68 7.19C18.64 6.78 18.18 5.57 17.24 4.48A6.5 6.5 0 0 0 15 2.78A7.75 7.75 0 0 1 16.68 2.62C18.39 2.66 19.75 3.3 20.7 4.52A.83 .83 0 0 1 20.76 4.61C21.36 5.74 20.53 9.84 18.27 13.39" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M10.92 8.29C10.9 8.44 10.67 8.65 10.41 8.65L10.34 8.64A.67 .67 0 0 1 9.92 8.38C9.88 8.33 9.82 8.23 9.83 8.14A.18 .18 0 0 1 9.91 8.02C10 7.94 10.2 7.92 10.41 7.95C10.68 7.98 10.95 8.11 10.92 8.29M17.53 7.95C17.54 8.02 17.49 8.12 17.4 8.21A.6 .6 0 0 1 17.06 8.4L17 8.4C16.76 8.4 16.55 8.2 16.53 8.09C16.51 7.94 16.75 7.83 17 7.8C17.25 7.76 17.51 7.8 17.53 7.95" })
        ] })
      }
    )
  ] });
});
export {
  IconBrandPostgres
};

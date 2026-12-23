/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-grafana{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-grafana *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-grafana .w{animation:pxi-brand-grafana-w 1.2s}@keyframes pxi-brand-grafana-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-22deg) scale(.93);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:rotate(18deg) scale(1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:rotate(-3deg)}96%{transform:none}}}.pxi-brand-grafana .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-grafana path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-grafana path{fill:#F46800}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandGrafana = forwardRef(function IconBrandGrafana2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-grafana", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-grafana ${className}` : "pxi pxi-brand-grafana",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M21.18 10.83A7.17 7.17 0 0 0 20.47 8.3A7.42 7.42 0 0 0 18.97 6.26C19.25 5.14 18.63 4.17 18.63 4.17C17.55 4.11 16.87 4.51 16.62 4.69L16.49 4.64Q16.21 4.52 15.92 4.43Q15.63 4.34 15.33 4.27A8.33 8.33 0 0 0 14.6 4.13C14.13 2.63 12.78 2 12.78 2C11.28 2.95 10.99 4.29 10.99 4.29L10.98 4.36Q10.86 4.4 10.73 4.44C10.62 4.47 10.5 4.52 10.39 4.56C10.27 4.6 10.16 4.65 10.04 4.7A7.5 7.5 0 0 0 8.75 5.42L8.69 5.4C6.61 4.6 4.76 5.56 4.76 5.56C4.6 7.77 5.59 9.17 5.79 9.42A9.67 9.67 0 0 0 5.29 11.62C3.36 12.56 2.79 14.51 2.79 14.51C4.4 16.36 6.27 16.47 6.27 16.47Q6.27 16.47 6.28 16.47C6.51 16.89 6.79 17.3 7.1 17.67Q7.29 17.91 7.5 18.13C6.92 19.8 7.59 21.2 7.59 21.2C9.37 21.26 10.55 20.41 10.79 20.22A8.17 8.17 0 0 0 13.43 20.63H13.5L13.54 20.63L13.63 20.63L13.72 20.63L13.72 20.63C14.56 21.83 16.04 22 16.04 22C17.1 20.89 17.16 19.79 17.16 19.55V19.5L17.16 19.45Q17.49 19.22 17.79 18.95A6.67 6.67 0 0 0 18.97 17.54C20.16 17.6 21 16.8 21 16.8C20.8 15.56 20.09 14.95 19.94 14.84L19.93 14.82L19.92 14.81L19.89 14.8Q19.9 14.68 19.91 14.57Q19.92 14.37 19.92 14.17V13.96L19.92 13.88L19.91 13.77A1.67 1.67 0 0 0 19.9 13.66Q19.9 13.61 19.89 13.55L19.88 13.45L19.86 13.35A5.17 5.17 0 0 0 18.17 10.24A5 5 0 0 0 15.48 9.02A5 5 0 0 0 14.77 8.98L14.69 8.99H14.63L14.6 8.99L14.51 9A3.98 3.98 0 0 0 11.73 10.41C11.45 10.74 11.24 11.11 11.09 11.49A3.83 3.83 0 0 0 10.83 13L10.83 13.08L10.84 13.22A3 3 0 0 0 11.42 14.73A2.94 2.94 0 0 0 12.95 15.8C13.22 15.88 13.5 15.92 13.76 15.91Q13.81 15.91 13.85 15.91L13.9 15.91L13.96 15.91Q14 15.9 14.04 15.9L14.06 15.9L14.09 15.89L14.14 15.89A.83 .83 0 0 0 14.23 15.87C14.26 15.86 14.29 15.86 14.32 15.85A2.17 2.17 0 0 0 15.08 15.5Q15.12 15.48 15.15 15.45A.21 .21 0 0 0 15.19 15.16A.2 .2 0 0 0 14.93 15.11L14.86 15.14Q14.75 15.2 14.63 15.24A2.08 2.08 0 0 1 14.23 15.32Q14.2 15.32 14.16 15.32L14.09 15.33L14.03 15.32L13.94 15.32H13.93L13.91 15.32L13.88 15.32Q13.84 15.32 13.8 15.31A2.17 2.17 0 0 1 13.2 15.13A2.17 2.17 0 0 1 12.64 14.77A2.1 2.1 0 0 1 11.97 13.54A1.92 1.92 0 0 1 11.95 13.17L11.95 13.07V13.05L11.95 13.02L11.96 12.97A2.63 2.63 0 0 1 13.08 11.06A2.58 2.58 0 0 1 13.86 10.71A2.5 2.5 0 0 1 14.51 10.62H14.56L14.62 10.62L14.66 10.63H14.68L14.74 10.63A3.33 3.33 0 0 1 16.1 11.04A3.28 3.28 0 0 1 17.43 12.42A3.17 3.17 0 0 1 17.77 13.6L17.77 13.67L17.77 13.73L17.77 13.79C17.77 13.81 17.78 13.83 17.77 13.85V13.9L17.77 13.96L17.77 14.11A5 5 0 0 1 17.7 14.64A4.17 4.17 0 0 1 17.48 15.41A4.42 4.42 0 0 1 16.96 16.36A4.21 4.21 0 0 1 14.26 18.03A4.17 4.17 0 0 1 13.72 18.09L13.69 18.09H13.45A5.5 5.5 0 0 1 12.02 17.87A5.67 5.67 0 0 1 9.18 15.98A5.83 5.83 0 0 1 8.56 15.02A5.5 5.5 0 0 1 7.97 12.85L7.96 12.78L7.96 12.77V12.72L7.96 12.66V12.58L7.96 12.49V12.44L7.96 12.3C7.96 12.12 7.98 11.92 8 11.73A7.5 7.5 0 0 1 8.24 10.61Q8.4 10.05 8.63 9.54A5.83 5.83 0 0 1 9.84 7.79A5 5 0 0 1 10.64 7.16Q10.85 7.02 11.07 6.9C11.15 6.86 11.23 6.82 11.3 6.79L11.42 6.74A5.83 5.83 0 0 1 12.01 6.51L12.13 6.48C12.17 6.46 12.21 6.45 12.26 6.44Q12.38 6.41 12.5 6.38C12.54 6.37 12.59 6.36 12.63 6.35L12.75 6.32L12.88 6.3L12.94 6.29L13 6.28L13.13 6.26C13.18 6.25 13.23 6.25 13.27 6.24L13.42 6.23L13.5 6.22L13.56 6.21L13.59 6.21L13.63 6.21L13.77 6.2L13.84 6.19H13.86L13.89 6.19L14.01 6.18A6.67 6.67 0 0 1 15.44 6.29A6.67 6.67 0 0 1 17.14 6.86A6.92 6.92 0 0 1 18.54 7.76L18.61 7.83L18.69 7.89C18.74 7.94 18.78 7.98 18.83 8.03Q18.9 8.09 18.97 8.16Q19.03 8.23 19.1 8.3A7.25 7.25 0 0 1 20.28 9.94C20.29 9.97 20.3 9.99 20.31 10.01L20.34 10.07L20.4 10.2C20.42 10.25 20.45 10.29 20.46 10.33L20.52 10.46A7.5 7.5 0 0 1 20.89 11.57A.16 .16 0 0 0 21.06 11.69A.15 .15 0 0 0 21.2 11.54Q21.22 11.23 21.18 10.82Z" })
      }
    )
  ] });
});
export {
  IconBrandGrafana
};

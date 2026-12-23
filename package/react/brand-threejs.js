/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-threejs{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-threejs *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-threejs .w{animation:pxi-brand-threejs-w 1.2s}@keyframes pxi-brand-threejs-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(-12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(370deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:rotate(358deg)}96%{transform:rotate(360deg)}100%{transform:rotate(360deg)}}}.pxi-brand-threejs .w{transform-box:view-box;transform-origin:10.2px 11px}.pxi-brand-threejs path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandThreejs = forwardRef(function IconBrandThreejs2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-threejs", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-threejs ${className}` : "pxi pxi-brand-threejs",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M2.32 2A.22 .22 0 0 0 2.1 2.28L4.52 12.04L4.52 12.07L6.93 21.83A.22 .22 0 0 0 7.3 21.94L21.84 7.96A.22 .22 0 0 0 21.74 7.58L16.92 6.19A.25 .25 0 0 0 16.82 6.17L7.32 3.43A.23 .23 0 0 0 7.2 3.4L2.38 2.01A.25 .25 0 0 0 2.32 2M2.63 2.54L6.76 3.73L3.66 6.72ZM7.51 3.95L11.56 5.12L8.52 8.05ZM7.07 4.05L8.09 8.16L4.02 6.99ZM12.31 5.33L16.37 6.5L13.32 9.44ZM11.87 5.44L12.88 9.52L8.84 8.36ZM17.12 6.72L21.25 7.91L18.15 10.88ZM16.69 6.82L17.7 10.92L13.64 9.76ZM3.83 7.4L7.96 8.59L4.86 11.57ZM8.71 8.79L12.77 9.96L9.72 12.9ZM8.27 8.91L9.3 13.09L5.17 11.89ZM13.5 10.19L17.64 11.37L14.53 14.36ZM13.07 10.29L14.1 14.47L9.97 13.28ZM5.04 12.32L9.11 13.49L6.06 16.43ZM9.92 13.73L13.98 14.9L10.94 17.82ZM9.47 13.76L10.48 17.87L6.42 16.7ZM6.23 17.11L10.42 18.31L7.27 21.34Z" })
      }
    )
  ] });
});
export {
  IconBrandThreejs
};

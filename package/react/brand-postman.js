/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-postman{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-postman *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-postman .w{animation:pxi-brand-postman-w 1.1s}@keyframes pxi-brand-postman-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translate(-.8px,.8px) rotate(12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translate(1px,-1px) rotate(-22deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(4deg)}94%{transform:none}}}.pxi-brand-postman .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-postman path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-postman path{fill:#FF6C37}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandPostman = forwardRef(function IconBrandPostman2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-postman", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-postman ${className}` : "pxi pxi-brand-postman",
        children: /* @__PURE__ */ jsx("g", { className: "w", children: /* @__PURE__ */ jsx("path", { className: "b", d: "M13.27 2.08C7.8 1.38 2.79 5.25 2.08 10.73C1.38 16.2 5.25 21.21 10.73 21.92C16.2 22.62 21.22 18.75 21.92 13.27C22.62 7.8 18.75 2.79 13.27 2.08M15.33 8.32A.72 .72 0 0 0 14.84 8.53L11.13 12.24L10.87 11.98L10.33 11.45C13.99 7.8 14.65 7.77 15.33 8.32M11.28 12.37L14.98 8.67A.52 .52 0 1 1 15.69 9.42L11.77 12.86ZM11.55 12.95L10.64 13.15A.05 .05 0 0 1 10.58 13.12A.05 .05 0 0 1 10.59 13.06L11.13 12.52ZM9.22 12.57L10.2 11.59L10.93 12.32L9.28 12.68A.06 .06 0 0 1 9.21 12.64A.06 .06 0 0 1 9.22 12.57M6.18 17.62A.06 .06 0 0 1 6.12 17.55A.08 .08 0 0 1 6.14 17.51H6.14L6.93 16.72L7.95 17.74ZM8.2 16.57A.19 .19 0 0 0 8.1 16.78L8.27 17.5A.1 .1 0 0 1 8.1 17.6H8.09L7.32 16.82L7.07 16.58L10.21 13.44L11.72 13.12L12.45 13.84C11.4 14.76 9.97 15.68 8.2 16.57M12.6 13.71H12.6L11.9 13.01L15.81 9.57A.83 .83 0 0 0 15.91 9.47C15.79 10.59 14.22 12.17 12.6 13.71M15.65 8.33L15.64 8.33A1.52 1.52 0 0 1 17.69 6.09L16.35 7.43A.1 .1 0 0 0 16.35 7.57L17.39 8.61A1.52 1.52 0 0 1 15.65 8.33M17.8 8.33A1.42 1.42 0 0 1 17.57 8.51H17.57L16.56 7.5L17.84 6.23C18.39 6.83 18.37 7.75 17.8 8.33M17.71 7.04A.12 .12 0 0 0 17.67 7.17A.35 .35 0 0 1 17.62 7.55A.12 .12 0 0 0 17.64 7.71A.12 .12 0 0 0 17.71 7.74A.12 .12 0 0 0 17.8 7.69A.57 .57 0 0 0 17.87 7.07A.12 .12 0 0 0 17.71 7.04" }) })
      }
    )
  ] });
});
export {
  IconBrandPostman
};

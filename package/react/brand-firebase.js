/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-firebase{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-firebase *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-firebase .w{animation:pxi-brand-firebase-w 1.15s}@keyframes pxi-brand-firebase-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:skewX(7deg) scale(.96,1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:skewX(-8deg) scale(1.04,.93);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:skewX(6deg) scale(.97,1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:skewX(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-brand-firebase .w{transform-box:view-box;transform-origin:12px 22px}.pxi-brand-firebase path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-firebase path{fill:#DD2C00}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandFirebase = forwardRef(function IconBrandFirebase2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-firebase", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-firebase ${className}` : "pxi pxi-brand-firebase",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M18.21 8.97C17.76 8.35 16.73 7.07 15.14 5.17A372.5 372.5 0 0 0 13.57 3.3L13.17 2.82L13 2.61L12.9 2.5L12.88 2.47L12.87 2.47L12.48 2L11.97 2.41A11.12 11.12 0 0 0 8.9 6.27A9.5 9.5 0 0 0 8.03 8.92A10 10 0 0 0 7.93 9.54A9.17 9.17 0 0 0 7.4 9.51L7.35 9.51A6.25 6.25 0 0 0 5.45 9.73L5.19 9.81L5.05 10.05A8 8 0 0 0 4.01 13.73A7.94 7.94 0 0 0 5.33 18.41A7.98 7.98 0 0 0 9.01 21.42L9.21 21.5L9.27 21.52L9.27 21.52A8 8 0 0 0 11.72 22Q11.87 22 12.01 22A7.92 7.92 0 0 0 15.08 21.38L15.09 21.39L15.35 21.26A8.03 8.03 0 0 0 18.62 18.48A8 8 0 0 0 19.99 14.28C20.05 12.48 19.45 10.7 18.21 8.97M12.31 14.55C12.58 15.59 12.53 16.59 12.15 17.52C11.21 16.59 10.51 15.56 10.09 14.46C9.64 13.29 9.36 12.18 9.28 11.15C9.68 11.28 10.05 11.46 10.37 11.67C11.32 12.28 11.97 13.26 12.31 14.55ZM12.48 19.57C12.88 19.88 13.31 20.16 13.74 20.43A6.58 6.58 0 0 1 11.77 20.66A6.67 6.67 0 0 1 11.46 20.64A7.5 7.5 0 0 0 12.48 19.57ZM13.61 14.21C13.18 12.58 12.33 11.35 11.1 10.55A6.17 6.17 0 0 0 9.28 9.76A7.5 7.5 0 0 1 9.35 9.16A9.67 9.67 0 0 1 10.11 6.86L10.11 6.85C10.26 6.55 10.42 6.25 10.62 5.93L10.7 5.8L10.69 5.8A9.75 9.75 0 0 1 12.31 3.88L12.55 4.16C13.11 4.82 13.64 5.45 14.12 6.02C15.19 7.32 16.59 9.01 17.13 9.76C18.19 11.23 18.7 12.74 18.65 14.24A6.64 6.64 0 0 1 15.32 19.77A12.92 12.92 0 0 1 13.21 18.44C13.87 17.13 14 15.71 13.61 14.21ZM11.46 18.71A6.58 6.58 0 0 1 9.72 20.26A5 5 0 0 1 9.52 20.18L9.46 20.16A6.64 6.64 0 0 1 6.43 17.65A6.62 6.62 0 0 1 5.35 13.77A6.58 6.58 0 0 1 6.09 10.96Q6.48 10.87 6.89 10.85L6.96 10.85Q7.16 10.84 7.35 10.85Q7.64 10.86 7.92 10.9C7.98 12.16 8.29 13.52 8.84 14.95C9.37 16.32 10.25 17.58 11.46 18.71Z" })
      }
    )
  ] });
});
export {
  IconBrandFirebase
};

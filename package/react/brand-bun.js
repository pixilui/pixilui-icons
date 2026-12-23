/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-bun{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-bun *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-bun .w{animation:pxi-brand-bun-w 1s}@keyframes pxi-brand-bun-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(.6px) scale(1.12,.74)}30%{transform:translateY(.6px) scale(1.12,.74);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateY(-1.6px) scale(.93,1.1);animation-timing-function:cubic-bezier(.55,0,1,.45)}64%{transform:translateY(0) scale(1.06,.93);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:scale(.99,1.01)}94%{transform:none}}}.pxi-brand-bun .w{transform-box:view-box;transform-origin:12px 20.5px}.pxi-brand-bun path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandBun = forwardRef(function IconBrandBun2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-bun", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-bun ${className}` : "pxi pxi-brand-bun",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M12 20.83C17.52 20.83 22 17.21 22 12.76C22 9.99 20.29 7.55 17.65 6.1C16.58 5.51 15.74 4.97 15.04 4.53C13.71 3.69 12.9 3.17 12 3.17C11.09 3.17 10.06 3.82 8.7 4.69A41.67 41.67 0 0 1 6.35 6.1C3.71 7.55 2 9.99 2 12.76C2 17.21 6.48 20.83 12 20.83ZM10.83 5.93C11.11 5.3 11.25 4.61 11.25 3.92C11.25 3.8 11.42 3.77 11.44 3.9C11.99 6.22 10.69 7.37 9.72 7.75C9.62 7.79 9.56 7.65 9.64 7.58A4.83 4.83 0 0 0 10.83 5.93M12.55 5.84A4.83 4.83 0 0 0 11.9 3.92V3.91C11.84 3.81 11.97 3.69 12.05 3.77C13.69 5.53 13.14 7.16 12.51 7.98C12.45 8.06 12.32 7.97 12.36 7.87A4.88 4.88 0 0 0 12.55 5.84M14.03 5.38A4.75 4.75 0 0 0 12.68 3.87V3.86C12.59 3.79 12.66 3.63 12.78 3.68C14.94 4.58 15.09 6.33 14.83 7.35A.1 .1 0 0 1 14.79 7.41A.09 .09 0 0 1 14.66 7.39A.1 .1 0 0 1 14.64 7.32A4.92 4.92 0 0 0 14.03 5.38M9.79 5.84C9.27 6.3 8.72 6.48 8.07 6.68C7.97 6.68 7.91 6.61 7.94 6.53C9.4 5.77 9.92 5.15 10.44 4.21C10.44 4.21 10.57 4.11 10.6 4.28C10.6 4.54 10.3 5.39 9.79 5.84M13.91 15.21A2.47 2.47 0 0 1 13.13 16.5C12.84 16.79 12.46 16.97 12.06 17.02A1.82 1.82 0 0 1 10.95 16.5A2.47 2.47 0 0 1 10.18 15.21A.2 .2 0 0 1 10.23 15.04A.19 .19 0 0 1 10.39 14.99H13.7A.19 .19 0 0 1 13.86 15.04C13.9 15.09 13.92 15.15 13.91 15.21M9.36 13.39A1.55 1.55 0 0 1 7.37 13.19A1.65 1.65 0 0 1 7.18 11.15C7.35 10.89 7.6 10.68 7.89 10.56A1.53 1.53 0 0 1 8.8 10.47C9.1 10.53 9.38 10.68 9.6 10.91A1.65 1.65 0 0 1 9.94 12.67A1.61 1.61 0 0 1 9.36 13.39ZM16.44 13.4A1.55 1.55 0 0 1 14.46 13.19A1.63 1.63 0 0 1 14 12.05C14 11.73 14.09 11.42 14.27 11.15C14.44 10.88 14.69 10.68 14.97 10.56A1.53 1.53 0 0 1 15.88 10.47C16.19 10.53 16.47 10.68 16.69 10.91A1.65 1.65 0 0 1 17.02 12.68A1.61 1.61 0 0 1 16.44 13.4" })
      }
    )
  ] });
});
export {
  IconBrandBun
};

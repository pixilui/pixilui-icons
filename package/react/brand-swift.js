/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-swift{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-swift *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-swift .w{animation:pxi-brand-swift-w 1.05s}@keyframes pxi-brand-swift-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translate(-1px,-1px) rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translate(1px,1px) rotate(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:translate(-.2px,-.3px) rotate(-2deg)}92%{transform:none}}}.pxi-brand-swift .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-swift path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-swift path{fill:#F05138}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandSwift = forwardRef(function IconBrandSwift2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-swift", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-swift ${className}` : "pxi pxi-brand-swift",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M8.26 2L7.54 2Q7.24 2 6.94 2.01Q6.77 2.01 6.61 2.02A7.5 7.5 0 0 0 5.62 2.12A4.58 4.58 0 0 0 4.38 2.54A4.2 4.2 0 0 0 2.54 4.37C2.33 4.77 2.2 5.18 2.12 5.62C2.05 6.06 2.02 6.5 2.01 6.94A29.17 29.17 0 0 0 2 7.54L2 8.26V15.74L2 16.46Q2 16.76 2.01 17.06C2.02 17.5 2.05 17.94 2.12 18.38C2.2 18.82 2.33 19.23 2.54 19.63A4.19 4.19 0 0 0 4.38 21.46C4.78 21.67 5.18 21.8 5.62 21.88C6.06 21.95 6.5 21.98 6.94 21.99Q7.24 22 7.54 22Q7.9 22 8.26 22H15.74L16.46 22Q16.76 22 17.06 21.99A8.75 8.75 0 0 0 18.38 21.88A4.42 4.42 0 0 0 19.63 21.46A4.2 4.2 0 0 0 21.46 19.63C21.67 19.23 21.8 18.82 21.88 18.38C21.95 17.94 21.98 17.5 21.99 17.06Q22 16.76 22 16.46Q22 16.1 22 15.74V8.26L22 7.54A28.33 28.33 0 0 0 21.99 6.94A8.75 8.75 0 0 0 21.88 5.62A4.42 4.42 0 0 0 21.46 4.37A4.2 4.2 0 0 0 19.63 2.54A4.42 4.42 0 0 0 18.38 2.12A8.75 8.75 0 0 0 17.06 2.01A29.17 29.17 0 0 0 16.46 2L15.74 2ZM13.29 4.84C16.71 6.9 18.74 10.81 17.91 14.12C17.89 14.2 17.87 14.27 17.85 14.34L17.85 14.35C19.57 16.46 19.1 18.73 18.88 18.3C17.98 16.56 16.32 16.99 15.47 17.43A5.83 5.83 0 0 1 15.24 17.56L15.22 17.57L15.22 17.57C13.46 18.51 11.09 18.58 8.71 17.56A10.48 10.48 0 0 1 4.01 13.52C4.55 13.92 5.13 14.28 5.76 14.57C8.27 15.75 10.8 15.66 12.59 14.57C10.04 12.61 7.92 10.06 6.29 7.99A8.83 8.83 0 0 1 5.45 6.84C7.4 8.62 10.48 10.86 11.59 11.49C9.24 9.01 7.17 5.95 7.27 6.05C10.97 9.78 14.38 11.88 14.38 11.88C14.51 11.95 14.6 12.01 14.68 12.06Q14.78 11.79 14.86 11.5C15.45 9.34 14.79 6.88 13.29 4.84Z" })
      }
    )
  ] });
});
export {
  IconBrandSwift
};

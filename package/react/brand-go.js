/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-go{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-go *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-go .w{animation:pxi-brand-go-w .95s}@keyframes pxi-brand-go-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateX(2px) skewX(6deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateX(-1.6px) skewX(-12deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(.6px) skewX(4deg)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-go .l{animation:pxi-brand-go-l .95s}@keyframes pxi-brand-go-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(.2,1)}34%{transform:scale(.2,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(1.4,1)}78%{transform:none}}}.pxi-brand-go .l{transform-box:view-box;transform-origin:9px 12px}.pxi-brand-go .w{transform-box:view-box;transform-origin:12px 15px}.pxi-brand-go path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-go path{fill:#00ADD8}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandGo = forwardRef(function IconBrandGo2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-go", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-go ${className}` : "pxi pxi-brand-go",
        children: /* @__PURE__ */ jsxs("g", { className: "w", children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M3.51 10.53C3.47 10.53 3.46 10.51 3.48 10.48L3.69 10.21C3.7 10.19 3.75 10.17 3.79 10.17H7.27C7.31 10.17 7.32 10.2 7.3 10.22L7.13 10.48C7.11 10.51 7.06 10.54 7.03 10.54ZM2.04 11.42C2 11.42 1.99 11.4 2.01 11.37L2.21 11.11C2.23 11.08 2.28 11.06 2.32 11.06H6.76C6.8 11.06 6.82 11.09 6.81 11.12L6.73 11.35C6.72 11.39 6.68 11.41 6.65 11.41ZM4.4 12.32C4.36 12.32 4.35 12.29 4.37 12.26L4.5 12.02C4.52 11.99 4.56 11.96 4.6 11.96H6.55C6.59 11.96 6.61 11.99 6.61 12.03L6.59 12.26C6.59 12.3 6.55 12.33 6.52 12.33Z" }),
          /* @__PURE__ */ jsx("path", { className: "g", d: "M14.5 10.35C13.89 10.51 13.47 10.62 12.87 10.78C12.72 10.82 12.71 10.83 12.58 10.68C12.44 10.52 12.33 10.41 12.13 10.31C11.51 10.01 10.92 10.1 10.37 10.46C9.7 10.89 9.36 11.52 9.37 12.31C9.38 13.09 9.92 13.73 10.69 13.84C11.35 13.92 11.9 13.69 12.34 13.19C12.43 13.09 12.51 12.97 12.6 12.83H10.73C10.52 12.83 10.47 12.71 10.54 12.54C10.67 12.24 10.9 11.73 11.04 11.48A.27 .27 0 0 1 11.28 11.32H14.82C14.81 11.59 14.81 11.85 14.77 12.11A4.17 4.17 0 0 1 13.97 14.02C13.27 14.95 12.35 15.52 11.19 15.68C10.24 15.8 9.35 15.62 8.57 15.04C7.85 14.49 7.44 13.77 7.34 12.87C7.21 11.81 7.52 10.86 8.16 10.02C8.86 9.11 9.77 8.54 10.89 8.34C11.81 8.17 12.68 8.28 13.47 8.81C13.99 9.15 14.36 9.62 14.6 10.19C14.66 10.27 14.62 10.32 14.5 10.35M17.73 15.74C16.84 15.72 16.03 15.46 15.35 14.88A3.06 3.06 0 0 1 14.3 13C14.12 11.9 14.42 10.92 15.09 10.06C15.8 9.12 16.66 8.64 17.81 8.43C18.81 8.26 19.74 8.35 20.59 8.93C21.36 9.45 21.84 10.17 21.96 11.1C22.13 12.41 21.75 13.49 20.84 14.4C20.2 15.05 19.41 15.46 18.5 15.65C18.24 15.7 17.98 15.71 17.73 15.74M20.04 11.8C20.03 11.68 20.03 11.58 20.01 11.48C19.84 10.52 18.95 9.97 18.03 10.19C17.12 10.39 16.54 10.96 16.32 11.88C16.15 12.64 16.52 13.41 17.22 13.72C17.76 13.95 18.29 13.92 18.81 13.66C19.58 13.26 19.99 12.64 20.04 11.8Z" })
        ] })
      }
    )
  ] });
});
export {
  IconBrandGo
};

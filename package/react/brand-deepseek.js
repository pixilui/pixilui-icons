/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-deepseek{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-deepseek *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-deepseek .w{animation:pxi-brand-deepseek-w 1.3s}@keyframes pxi-brand-deepseek-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translate(-1px,1.8px) rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translate(.8px,-1.6px) rotate(12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:translateY(.4px) rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}96%{transform:none}}}.pxi-brand-deepseek .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-deepseek path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-deepseek path{fill:#5786FE}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandDeepseek = forwardRef(function IconBrandDeepseek2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-deepseek", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-deepseek ${className}` : "pxi pxi-brand-deepseek",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M21.79 5.88C21.58 5.77 21.49 5.97 21.36 6.07C21.32 6.1 21.29 6.14 21.25 6.18C20.94 6.51 20.58 6.73 20.11 6.71C19.41 6.67 18.82 6.88 18.3 7.41C18.19 6.76 17.82 6.37 17.26 6.12C16.97 5.99 16.67 5.86 16.47 5.58C16.32 5.38 16.29 5.16 16.21 4.94C16.17 4.8 16.12 4.67 15.97 4.64C15.8 4.62 15.74 4.76 15.67 4.87C15.41 5.35 15.31 5.88 15.32 6.41C15.34 7.6 15.85 8.56 16.85 9.23C16.97 9.31 17 9.39 16.96 9.5C16.89 9.74 16.81 9.96 16.74 10.2C16.69 10.35 16.62 10.38 16.47 10.31A4.58 4.58 0 0 1 15.02 9.33C14.3 8.64 13.66 7.88 12.85 7.28A10 10 0 0 0 12.28 6.89C11.46 6.09 12.39 5.44 12.6 5.36C12.83 5.28 12.68 5 11.95 5C11.23 5.01 10.56 5.25 9.71 5.57A2.5 2.5 0 0 1 9.33 5.69A8 8 0 0 0 6.92 5.6C5.35 5.78 4.1 6.52 3.18 7.79C2.07 9.31 1.81 11.04 2.13 12.85C2.46 14.75 3.43 16.33 4.93 17.56C6.47 18.84 8.26 19.46 10.29 19.34C11.53 19.27 12.9 19.11 14.45 17.79C14.85 17.99 15.25 18.07 15.94 18.13C16.46 18.17 16.97 18.1 17.36 18.02C17.97 17.89 17.93 17.32 17.71 17.22C15.91 16.38 16.3 16.72 15.95 16.45C16.86 15.37 18.25 13.45 18.68 10.84C18.72 10.55 18.78 10.14 18.77 9.91C18.77 9.76 18.8 9.71 18.96 9.69A3.5 3.5 0 0 0 20.25 9.3C21.42 8.66 21.89 7.62 22 6.37C22.01 6.17 21.99 5.98 21.79 5.88M11.65 17.14C9.91 15.77 9.07 15.32 8.72 15.34C8.39 15.36 8.45 15.73 8.52 15.98C8.6 16.22 8.69 16.38 8.83 16.59C8.93 16.73 8.99 16.94 8.74 17.09C8.18 17.44 7.2 16.98 7.16 16.96C6.02 16.29 5.07 15.41 4.41 14.2C3.76 13.04 3.38 11.79 3.32 10.47C3.31 10.14 3.4 10.03 3.72 9.97A3.92 3.92 0 0 1 5 9.94C6.77 10.2 8.28 10.99 9.55 12.25C10.27 12.97 10.82 13.82 11.39 14.66C11.99 15.55 12.63 16.4 13.45 17.09C13.74 17.33 13.97 17.52 14.2 17.65C13.53 17.73 12.41 17.74 11.65 17.14ZM12.48 11.77A.26 .26 0 0 1 12.83 11.53A.25 .25 0 0 1 12.92 11.6A.25 .25 0 0 1 13 11.77C13 11.92 12.88 12.03 12.74 12.03A.25 .25 0 0 1 12.48 11.77M15.08 13.1C14.91 13.17 14.74 13.23 14.58 13.24A1.04 1.04 0 0 1 13.92 13.03C13.69 12.83 13.53 12.73 13.46 12.39A1.42 1.42 0 0 1 13.47 11.9C13.53 11.63 13.47 11.46 13.27 11.3C13.12 11.17 12.92 11.13 12.7 11.13A.5 .5 0 0 1 12.49 11.07A.21 .21 0 0 1 12.39 10.77A.83 .83 0 0 1 12.55 10.59C12.85 10.43 13.19 10.48 13.51 10.61C13.8 10.73 14.02 10.95 14.34 11.26C14.67 11.63 14.73 11.74 14.91 12.02C15.06 12.24 15.19 12.47 15.28 12.73C15.34 12.89 15.27 13.02 15.08 13.1" })
      }
    )
  ] });
});
export {
  IconBrandDeepseek
};

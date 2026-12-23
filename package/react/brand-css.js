/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-css{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-css *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-css .w{animation:pxi-brand-css-w .95s}@keyframes pxi-brand-css-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(1.1,.76)}30%{transform:scale(1.1,.76);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(.95,1.08);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:scale(1.01,.98)}90%{transform:none}}}.pxi-brand-css .w{transform-box:view-box;transform-origin:12px 22px}.pxi-brand-css path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-css path{fill:#663399}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandCss = forwardRef(function IconBrandCss2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-css", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-css ${className}` : "pxi pxi-brand-css",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M2 2V18.8A3.2 3.2 0 0 0 5.2 22H18.8A3.2 3.2 0 0 0 22 18.8V5.2A3.2 3.2 0 0 0 18.8 2ZM13.88 12.9C15.18 12.9 15.78 13.8 15.8 15.1H14.46C14.48 14.86 14.42 14.6 14.34 14.4C14.26 14.24 14.1 14.18 13.88 14.18C13.5 14.18 13.3 14.4 13.3 14.88C13.28 15.36 13.54 15.62 13.94 15.78C14.54 16.02 15.28 16.4 15.54 16.86Q15.9 17.4 15.9 18.24C15.9 19.58 15.14 20.4 13.82 20.4C12.44 20.4 11.82 19.54 11.8 18.16H13.2C13.2 18.82 13.42 19.14 13.86 19.14C14.08 19.14 14.24 19.08 14.32 18.94C14.48 18.68 14.52 17.96 14.28 17.68C14.02 17.34 13.52 17.18 13.18 17Q12.49 16.67 12.16 16.22C11.96 15.92 11.86 15.48 11.86 14.94C11.86 13.74 12.64 12.88 13.88 12.9M18.38 12.9C19.7 12.9 20.3 13.8 20.32 15.1H18.98C18.98 14.86 18.94 14.6 18.84 14.4C18.76 14.24 18.62 14.18 18.4 14.18C18 14.18 17.8 14.4 17.8 14.88S18.04 15.62 18.46 15.78C19.04 16.02 19.8 16.4 20.06 16.86C20.28 17.22 20.4 17.68 20.4 18.24C20.42 19.58 19.66 20.4 18.34 20.4C16.94 20.4 16.32 19.52 16.3 18.16H17.7C17.7 18.78 17.92 19.14 18.36 19.14C18.58 19.14 18.74 19.08 18.82 18.94C19 18.68 19.04 17.96 18.78 17.68C18.54 17.34 18.04 17.18 17.68 17C17.22 16.78 16.88 16.52 16.68 16.22S16.38 15.48 16.38 14.94C16.36 13.74 17.14 12.88 18.38 12.9M9.19 12.92C9.78 12.91 10.37 13.08 10.72 13.44C11.08 13.8 11.28 14.38 11.26 15.1H9.78C9.8 14.72 9.7 14.44 9.42 14.3C9.16 14.18 8.78 14.26 8.68 14.5C8.58 14.72 8.52 14.98 8.54 15.22V18.14C8.54 18.76 8.76 19.08 9.18 19.08A.54 .54 0 0 0 9.64 18.86C9.78 18.66 9.8 18.4 9.78 18.16H11.26C11.34 19.52 10.44 20.42 9.12 20.4C7.84 20.4 7.04 19.68 7.06 18.34V14.98C7.06 14.3 7.26 13.78 7.64 13.44C8 13.1 8.59 12.92 9.19 12.91" })
      }
    )
  ] });
});
export {
  IconBrandCss
};

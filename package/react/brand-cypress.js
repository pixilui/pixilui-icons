/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-cypress{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-cypress *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-cypress .a{animation:pxi-brand-cypress-a 1.05s}@keyframes pxi-brand-cypress-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:rotate(-16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(-2deg)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-cypress .c{animation:pxi-brand-cypress-c 1.05s}@keyframes pxi-brand-cypress-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(.8px) rotate(14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translateX(-.6px) rotate(-10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}}.pxi-brand-cypress .a{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-cypress path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-cypress path{fill:#69D3A7}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandCypress = forwardRef(function IconBrandCypress2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-cypress", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsxs(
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
        className: className ? `pxi pxi-brand-cypress ${className}` : "pxi pxi-brand-cypress",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12 2.02C11.28 2.02 10.6 2.11 10.21 2.18V2.18A9.94 9.94 0 0 0 2 12C2 12.94 2.13 13.86 2.39 14.75C2.42 14.88 2.46 15 2.5 15.13C3.84 19.18 7.69 21.98 12 21.98C12.05 21.98 12.21 21.98 12.41 21.97A1.85 1.85 0 0 0 14.04 20.83L14.43 19.87L19.02 8.7H17.52L15.59 13.59L13.64 8.7H12.05L14.78 15.38L12.75 20.3A.45 .45 0 0 1 12.36 20.58C12.24 20.59 12.12 20.59 12 20.59C8.18 20.59 4.77 18.03 3.72 14.37A8.58 8.58 0 0 1 3.39 12A8.56 8.56 0 0 1 10.56 3.53C10.75 3.5 11.3 3.41 12 3.41C15.68 3.41 18.89 5.69 20.11 9.12C20.15 9.24 20.19 9.36 20.23 9.48C20.48 10.3 20.61 11.14 20.61 12A8.54 8.54 0 0 1 14.51 20.22L14.91 21.55C19.15 20.26 22 16.43 22 12C22 10.71 21.75 9.61 21.46 8.76L21.35 8.46H21.35C19.88 4.58 16.2 2.02 12 2.02" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M9.03 8.57C8.03 8.57 7.22 8.9 6.54 9.55C5.88 10.21 5.54 11.03 5.54 12C5.54 12.96 5.88 13.78 6.54 14.43C7.22 15.09 8.03 15.41 9.03 15.41C10.45 15.41 11.66 14.62 12.18 13.34L12.21 13.27L10.85 12.81C10.71 13.19 10.22 14.05 9.03 14.05C8.47 14.05 7.99 13.85 7.62 13.47C7.24 13.07 7.04 12.58 7.04 12C7.04 11.42 7.23 10.94 7.62 10.52C7.99 10.14 8.47 9.94 9.03 9.94C10.23 9.94 10.71 10.84 10.86 11.18L12.21 10.72L12.18 10.65C11.66 9.37 10.45 8.58 9.03 8.58" })
        ]
      }
    )
  ] });
});
export {
  IconBrandCypress
};

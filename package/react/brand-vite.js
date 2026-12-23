/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-vite{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-vite *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-vite .w{animation:pxi-brand-vite-w .8s}@keyframes pxi-brand-vite-w{0%,14%{opacity:1;animation-timing-function:steps(1)}20%{transform:translateX(.6px);opacity:.15;animation-timing-function:steps(1)}28%{transform:translateX(-.5px);opacity:1;animation-timing-function:steps(1)}34%{opacity:.15;animation-timing-function:steps(1)}42%{transform:scale(1.08);opacity:1;animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(1);opacity:1}}}.pxi-brand-vite .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-vite path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-vite path{fill:#9135FF}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandVite = forwardRef(function IconBrandVite2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-vite", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-vite ${className}` : "pxi pxi-brand-vite",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M12.88 21.37A.47 .47 0 0 1 12.03 21.07V16.73C12.03 16.21 11.6 15.78 11.08 15.78H6.29A.47 .47 0 0 1 5.9 15.03L9.05 10.62C9.5 9.99 9.05 9.12 8.28 9.12H2.48A.48 .48 0 0 1 2.02 8.5A.5 .5 0 0 1 2.09 8.36L6.17 2.65A.47 .47 0 0 1 6.56 2.45H18.72A.47 .47 0 0 1 19.11 3.2L15.96 7.61C15.51 8.24 15.96 9.12 16.74 9.12H21.52C21.72 9.12 21.88 9.23 21.95 9.38A.47 .47 0 0 1 21.9 9.89Z" })
      }
    )
  ] });
});
export {
  IconBrandVite
};

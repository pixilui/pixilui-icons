/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-php{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-php *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-php .w{animation:pxi-brand-php-w 1.05s}@keyframes pxi-brand-php-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(-2deg)}92%{transform:none}}}.pxi-brand-php .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-php path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-php path{fill:#777BB4}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandPhp = forwardRef(function IconBrandPhp2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-php", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-php ${className}` : "pxi pxi-brand-php",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M7.84 10.51H7.05L6.63 12.71H7.32Q8.02 12.71 8.36 12.45Q8.7 12.19 8.82 11.58Q8.93 10.99 8.71 10.75Q8.5 10.51 7.84 10.51M12 6.74C6.48 6.74 2 9.09 2 12S6.48 17.26 12 17.26S22 14.91 22 12S17.52 6.74 12 6.74M9.28 12.95C9.07 13.16 8.8 13.31 8.52 13.41Q8.1 13.54 7.45 13.54H6.46L6.19 14.95H5.04L6.07 9.67H8.28Q9.27 9.67 9.73 10.2Q10.19 10.72 10.01 11.66A2.33 2.33 0 0 1 9.75 12.36Q9.57 12.68 9.28 12.95M12.64 13.54L13.09 11.21Q13.17 10.81 13.03 10.67Q12.9 10.53 12.46 10.53H11.55L10.96 13.55H9.82L10.85 8.27H11.99L11.71 9.68H12.73Q13.69 9.68 14.05 10.01C14.42 10.34 14.37 10.59 14.27 11.09L13.79 13.54ZM18.97 11.66A2.33 2.33 0 0 1 18.71 12.36Q18.54 12.68 18.25 12.95A2.03 2.03 0 0 1 17.48 13.41Q17.06 13.54 16.41 13.54H15.43L15.15 14.95H14.01L15.03 9.67H17.24Q18.23 9.67 18.69 10.2Q19.15 10.72 18.97 11.66M16.8 10.51H16.02L15.59 12.71H16.29Q16.98 12.71 17.32 12.45Q17.66 12.19 17.78 11.58Q17.9 10.99 17.68 10.75C17.46 10.51 17.24 10.51 16.8 10.51" })
      }
    )
  ] });
});
export {
  IconBrandPhp
};

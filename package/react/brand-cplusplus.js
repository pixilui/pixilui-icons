/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-cplusplus{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-cplusplus *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-cplusplus .w{animation:pxi-brand-cplusplus-w 1.05s}@keyframes pxi-brand-cplusplus-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-20deg) scale(.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(18deg) scale(1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(-4deg)}94%{transform:none}}}.pxi-brand-cplusplus .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-cplusplus path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-cplusplus path{fill:#00599C}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandCplusplus = forwardRef(function IconBrandCplusplus2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-cplusplus", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-cplusplus ${className}` : "pxi pxi-brand-cplusplus",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M20.66 7C20.52 6.76 20.33 6.55 20.12 6.43L12.77 2.18C12.35 1.94 11.66 1.94 11.23 2.18L3.88 6.42C3.46 6.67 3.11 7.27 3.11 7.76V16.24C3.11 16.49 3.2 16.76 3.34 17S3.67 17.45 3.88 17.58L11.23 21.82C11.65 22.06 12.35 22.06 12.77 21.82L20.12 17.58C20.33 17.45 20.52 17.24 20.66 17S20.89 16.49 20.89 16.24V7.76C20.89 7.51 20.8 7.24 20.66 7M12 17.93C8.73 17.93 6.08 15.27 6.08 12S8.73 6.08 12 6.08A5.94 5.94 0 0 1 17.13 9.04L14.57 10.52A2.98 2.98 0 0 0 12 9.04A2.97 2.97 0 0 0 9.04 12A2.97 2.97 0 0 0 12 14.96A2.98 2.98 0 0 0 14.57 13.48L17.13 14.96A5.95 5.95 0 0 1 12 17.93M17.93 12.33H17.27V12.99H16.61V12.33H15.95V11.67H16.61V11.01H17.27V11.67H17.93ZM20.39 12.33H19.73V12.99H19.08V12.33H18.42V11.67H19.08V11.01H19.73V11.67H20.39Z" })
      }
    )
  ] });
});
export {
  IconBrandCplusplus
};

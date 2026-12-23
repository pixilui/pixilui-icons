/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-google-cloud{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-google-cloud *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-google-cloud .w{animation:pxi-brand-google-cloud-w 1.15s}@keyframes pxi-brand-google-cloud-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(-1.2px) scale(.96);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translateX(1px) scale(1.05,1.04);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateX(-.2px)}94%{transform:none}}}.pxi-brand-google-cloud .w{transform-box:view-box;transform-origin:12px 18px}.pxi-brand-google-cloud path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-google-cloud path{fill:#4285F4}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandGoogleCloud = forwardRef(function IconBrandGoogleCloud2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-google-cloud", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-google-cloud ${className}` : "pxi pxi-brand-google-cloud",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M12.16 3.98A7.79 7.79 0 0 0 4.46 9.73C4.51 9.71 4.42 9.74 4.46 9.73C1.23 11.85 1.19 16.49 4.26 18.84L4.26 18.84L4.26 18.86A5.58 5.58 0 0 0 7.65 19.99H11.96L11.99 20.02H16.32C21.89 20.06 24.13 12.85 19.51 9.73A7.81 7.81 0 0 0 17.16 5.93L17.13 5.97L17.13 5.93A7.78 7.78 0 0 0 12.16 3.98M11.86 7.44C12.9 7.41 13.96 7.75 14.77 8.4A4.33 4.33 0 0 1 16.32 11.8V12.23C19.26 12.17 19.26 16.61 16.32 16.55H11.99L11.98 16.56V16.53H7.65A2.17 2.17 0 0 1 6.77 16.34H6.77A2.16 2.16 0 1 1 9.63 13.47L12.14 10.96A5.62 5.62 0 0 0 8.76 8.87C8.77 8.86 8.79 8.85 8.8 8.85A4.33 4.33 0 0 1 11.86 7.44Z" })
      }
    )
  ] });
});
export {
  IconBrandGoogleCloud
};

/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-openai{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-openai *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-openai .w{animation:pxi-brand-openai-w 1.2s}@keyframes pxi-brand-openai-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(67deg)}88%{transform:rotate(59deg)}100%{transform:rotate(60deg)}}}.pxi-brand-openai .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-openai path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandOpenai = forwardRef(function IconBrandOpenai2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-openai", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-openai ${className}` : "pxi pxi-brand-openai",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M20.57 10.18A5 5 0 0 0 20.14 6.09A5.04 5.04 0 0 0 14.71 3.68A5.05 5.05 0 0 0 6.15 5.48A5 5 0 0 0 2.82 7.9A5.04 5.04 0 0 0 3.44 13.81A4.98 4.98 0 0 0 3.86 17.91A5.04 5.04 0 0 0 9.29 20.32A5 5 0 0 0 13.05 22A5.05 5.05 0 0 0 17.86 18.5A5 5 0 0 0 21.19 16.08A5.05 5.05 0 0 0 20.57 10.18M13.05 20.69A3.73 3.73 0 0 1 10.65 19.83L10.77 19.76L14.75 17.46A.67 .67 0 0 0 15.08 16.89V11.28L16.76 12.25A.06 .06 0 0 1 16.8 12.29V16.95A3.75 3.75 0 0 1 13.05 20.69M5 17.25A3.73 3.73 0 0 1 4.55 14.74L4.67 14.81L8.66 17.11A.64 .64 0 0 0 9.31 17.11L14.18 14.3V16.25A.07 .07 0 0 1 14.15 16.3L10.12 18.62A3.75 3.75 0 0 1 5 17.25M3.95 8.58A3.75 3.75 0 0 1 5.92 6.94V11.67A.64 .64 0 0 0 6.25 12.23L11.09 15.03L9.41 16A.07 .07 0 0 1 9.35 16L5.32 13.68A3.75 3.75 0 0 1 3.95 8.56ZM17.78 11.79L12.92 8.97L14.6 8A.07 .07 0 0 1 14.66 8L18.68 10.33A3.75 3.75 0 0 1 18.12 17.08V12.35A.66 .66 0 0 0 17.78 11.79M19.46 9.27L19.34 9.2L15.36 6.88A.65 .65 0 0 0 14.71 6.88L9.84 9.69V7.75A.06 .06 0 0 1 9.86 7.7L13.89 5.37A3.75 3.75 0 0 1 19.46 9.26ZM8.92 12.72L7.24 11.75A.07 .07 0 0 1 7.21 11.7V7.06A3.75 3.75 0 0 1 13.35 4.19L13.24 4.25L9.25 6.55A.67 .67 0 0 0 8.93 7.12ZM9.84 10.75L12.01 9.5L14.18 10.75V13.25L12.01 14.5L9.84 13.25Z" })
      }
    )
  ] });
});
export {
  IconBrandOpenai
};

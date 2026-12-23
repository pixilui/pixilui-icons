/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-auth0{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-auth0 *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-auth0 .w{animation:pxi-brand-auth0-w .95s}@keyframes pxi-brand-auth0-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(-1.8px) scale(1.04)}30%{transform:translateY(-1.8px) scale(1.04);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translateY(.8px) scale(1.05,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateY(-.2px)}82%{transform:none}}}.pxi-brand-auth0 .w{transform-box:view-box;transform-origin:12px 21px}.pxi-brand-auth0 path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-auth0 path{fill:#EB5424}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandAuth0 = forwardRef(function IconBrandAuth02({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-auth0", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-auth0 ${className}` : "pxi pxi-brand-auth0",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M20.32 8.21L18.35 2H5.62L3.68 8.21C2.56 11.8 3.71 15.88 6.86 18.22L12.01 22L17.14 18.21C20.27 15.87 21.46 11.8 20.32 8.19L15.18 12.01L17.14 18.22L12 14.39L6.87 18.2L8.84 12.01L3.68 8.22L10.04 8.18L12.01 2L13.97 8.17L20.32 8.21Z" })
      }
    )
  ] });
});
export {
  IconBrandAuth0
};

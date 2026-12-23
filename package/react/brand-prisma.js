/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-prisma{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-prisma *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-prisma .w{animation:pxi-brand-prisma-w 1.05s}@keyframes pxi-brand-prisma-w{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:scale(.12,1)}24%{transform:scale(.12,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:rotate(4deg) scale(1.06,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(-2deg)}92%{transform:none}}}.pxi-brand-prisma .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-prisma path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandPrisma = forwardRef(function IconBrandPrisma2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-prisma", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-prisma ${className}` : "pxi pxi-brand-prisma",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M20.17 17.24L13.29 2.63A1.1 1.1 0 0 0 12.35 2A1.09 1.09 0 0 0 11.35 2.52L3.89 14.61A1.13 1.13 0 0 0 3.9 15.82L7.55 21.47A1.18 1.18 0 0 0 8.87 21.95L19.45 18.82C19.78 18.72 20.04 18.5 20.18 18.19S20.32 17.54 20.17 17.24M18.63 17.86L9.65 20.52A.38 .38 0 0 1 9.17 20.09L12.38 4.72C12.44 4.43 12.84 4.39 12.96 4.66L18.9 17.27A.43 .43 0 0 1 18.63 17.86" })
      }
    )
  ] });
});
export {
  IconBrandPrisma
};

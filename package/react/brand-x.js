/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-x{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-x *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-x .w{animation:pxi-brand-x-w 1.05s}@keyframes pxi-brand-x-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(-16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(370deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:rotate(358deg)}100%{transform:rotate(360deg)}}}.pxi-brand-x .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-x path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandX = forwardRef(function IconBrandX2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-x", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-x ${className}` : "pxi pxi-brand-x",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M13.86 10.47L21.15 2H19.42L13.1 9.35L8.04 2H2.21L9.85 13.12L2.21 22H3.94L10.62 14.24L15.96 22H21.79ZM11.5 13.22L10.72 12.11L4.56 3.3H7.21L12.19 10.41L12.96 11.52L19.42 20.76H16.77Z" })
      }
    )
  ] });
});
export {
  IconBrandX
};

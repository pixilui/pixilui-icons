/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-salesforce{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-salesforce *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-salesforce .w{animation:pxi-brand-salesforce-w 1.2s}@keyframes pxi-brand-salesforce-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1.08,.88);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateY(-1px) scale(.95,1.08);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:scale(1.02,.98)}94%{transform:none}}}.pxi-brand-salesforce .w{transform-box:view-box;transform-origin:12px 18px}.pxi-brand-salesforce path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-salesforce path{fill:#00A1E0}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandSalesforce = forwardRef(function IconBrandSalesforce2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-salesforce", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-salesforce ${className}` : "pxi pxi-brand-salesforce",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M10.34 6.51A3.5 3.5 0 0 1 12.88 5.42C14.18 5.42 15.34 6.17 15.95 7.26C16.48 7.01 17.08 6.89 17.7 6.89C20.08 6.89 22 8.84 22 11.24S20.08 15.59 17.69 15.59C17.4 15.59 17.11 15.55 16.84 15.5A3.12 3.12 0 0 1 14.09 17.12C13.59 17.12 13.12 17 12.71 16.81A3.59 3.59 0 0 1 9.4 19A3.58 3.58 0 0 1 6.03 16.65C5.8 16.7 5.58 16.71 5.34 16.71C3.5 16.71 2 15.21 2 13.34C2 12.09 2.68 11 3.68 10.41C3.46 9.94 3.35 9.41 3.35 8.88C3.35 6.72 5.1 5 7.23 5C8.5 5 9.6 5.59 10.33 6.5" })
      }
    )
  ] });
});
export {
  IconBrandSalesforce
};

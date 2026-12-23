/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-vscode{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-vscode *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-vscode .w{animation:pxi-brand-vscode-w 1s}@keyframes pxi-brand-vscode-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(.45,1)}34%{transform:scale(.45,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1.05,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:scale(.98,1)}94%{transform:none}}}.pxi-brand-vscode .w{transform-box:view-box;transform-origin:22px 12px}.pxi-brand-vscode path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-vscode path{fill:#007ACC}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandVscode = forwardRef(function IconBrandVscode2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-vscode", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-vscode ${className}` : "pxi pxi-brand-vscode",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M21.29 4.16L17.18 2.17A1.24 1.24 0 0 0 15.75 2.42L7.87 9.61L4.44 7A.83 .83 0 0 0 3.37 7.05L2.27 8.05A.83 .83 0 0 0 2.27 9.28L5.25 12L2.27 14.72A.83 .83 0 0 0 2.27 15.95L3.38 16.95A.83 .83 0 0 0 4.44 17L7.87 14.39L15.76 21.58A1.24 1.24 0 0 0 17.18 21.82L21.29 19.84A1.25 1.25 0 0 0 22 18.72V5.28A1.25 1.25 0 0 0 21.29 4.16M17 16.54L11.02 12L17 7.46Z" })
      }
    )
  ] });
});
export {
  IconBrandVscode
};

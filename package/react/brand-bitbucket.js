/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-bitbucket{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-bitbucket *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-bitbucket .w{animation:pxi-brand-bitbucket-w 1.15s}@keyframes pxi-brand-bitbucket-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:rotate(-11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:rotate(-2deg)}98%{transform:none}}}.pxi-brand-bitbucket .w{transform-box:view-box;transform-origin:12px 2px}.pxi-brand-bitbucket path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-bitbucket path{fill:#0052CC}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandBitbucket = forwardRef(function IconBrandBitbucket2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-bitbucket", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-bitbucket ${className}` : "pxi pxi-brand-bitbucket",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M2.65 3.01A.64 .64 0 0 0 2.01 3.75L4.73 20.26C4.8 20.68 5.16 20.99 5.58 20.99H18.62A.64 .64 0 0 0 19.27 20.45L21.99 3.76A.64 .64 0 0 0 21.35 3.02ZM14.1 14.94H9.94L8.81 9.05H15.11Z" })
      }
    )
  ] });
});
export {
  IconBrandBitbucket
};

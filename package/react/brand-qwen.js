/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-qwen{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-qwen *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-qwen .w{animation:pxi-brand-qwen-w 1.25s}@keyframes pxi-brand-qwen-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(-128deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:rotate(-119deg)}100%{transform:rotate(-120deg)}}}.pxi-brand-qwen .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-qwen path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-qwen path{fill:#082DFF}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandQwen = forwardRef(function IconBrandQwen2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-qwen", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-qwen ${className}` : "pxi pxi-brand-qwen",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M21.93 14.12L19.35 9.64L20.57 7.52A.47 .47 0 0 0 20.57 7.05L19.21 4.69A.47 .47 0 0 0 18.8 4.46H13.63L12.41 2.33A.47 .47 0 0 0 12 2.1H9.28A.47 .47 0 0 0 8.87 2.33L6.28 6.81H3.83A.47 .47 0 0 0 3.42 7.05L2.06 9.41A.47 .47 0 0 0 2.06 9.88L4.65 14.36L3.43 16.48A.47 .47 0 0 0 3.43 16.95L4.79 19.31A.47 .47 0 0 0 5.2 19.55H10.37L11.59 21.67A.47 .47 0 0 0 12 21.9H14.72A.47 .47 0 0 0 15.13 21.67L17.72 17.19H20.17A.47 .47 0 0 0 20.57 16.95L21.94 14.59A.46 .46 0 0 0 21.93 14.12M9.28 2.57L10.64 4.93L9.28 7.29H20.17L18.8 9.64H8.19L6.69 7.05ZM10.37 19.07L5.2 19.07L6.56 16.71H9.28L3.83 7.29H6.56Q9.21 11.88 11.86 16.48ZM18.8 14.36L17.44 12L12 21.43L10.64 19.07C12.41 16.01 14.18 12.95 15.95 9.88H18.94L21.53 14.36Z" })
      }
    )
  ] });
});
export {
  IconBrandQwen
};

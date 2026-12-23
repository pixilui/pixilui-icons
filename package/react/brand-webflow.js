/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-webflow{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-webflow *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-webflow .w{animation:pxi-brand-webflow-w .95s}@keyframes pxi-brand-webflow-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(-1.6px) skewX(-8deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateX(1.8px) skewX(9deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateX(-.4px) skewX(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}}.pxi-brand-webflow .w{transform-box:view-box;transform-origin:12px 17px}.pxi-brand-webflow path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-webflow path{fill:#146EF5}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandWebflow = forwardRef(function IconBrandWebflow2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-webflow", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-webflow ${className}` : "pxi pxi-brand-webflow",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M22 5.76L15.62 18.24H9.62L12.29 13.07H12.17C9.97 15.93 6.68 17.81 2 18.24V13.14S5 12.96 6.76 11.11H2V5.76H7.35V10.16L7.47 10.16L9.65 5.76H13.7V10.13H13.82L16.08 5.76Z" })
      }
    )
  ] });
});
export {
  IconBrandWebflow
};

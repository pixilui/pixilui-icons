/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-vue{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-vue *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-vue .w{animation:pxi-brand-vue-w .95s}@keyframes pxi-brand-vue-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(.8,1.04)}30%{transform:scale(.8,1.04);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1.08,.96);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:scale(.98,1.01)}90%{transform:none}}}.pxi-brand-vue .w{transform-box:view-box;transform-origin:12px 21px}.pxi-brand-vue path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-vue path{fill:#4FC08D}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandVue = forwardRef(function IconBrandVue2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-vue", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-vue ${className}` : "pxi pxi-brand-vue",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M22 3.34H13.72L12 6.3L10.28 3.34H2L12 20.66ZM12 13.73L6.3 3.86H9.99L12 7.34L14.01 3.86H17.7Z" })
      }
    )
  ] });
});
export {
  IconBrandVue
};

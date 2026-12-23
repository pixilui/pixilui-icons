/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-databricks{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-databricks *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-databricks .w{animation:pxi-brand-databricks-w 1s}@keyframes pxi-brand-databricks-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(1.04,.64)}30%{transform:scale(1.04,.64);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(.97,1.08);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:scale(1.01,.98)}90%{transform:none}}}.pxi-brand-databricks .w{transform-box:view-box;transform-origin:12px 22px}.pxi-brand-databricks path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-databricks path{fill:#FF3621}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandDatabricks = forwardRef(function IconBrandDatabricks2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-databricks", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-databricks ${className}` : "pxi pxi-brand-databricks",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M2.79 13.82L12 19L20.27 14.38V16.22L12 20.89L3.26 15.92L2.79 16.17V16.82L12 22L21.21 16.82V13.22L20.78 12.96L12 17.93L3.78 13.22V11.38L12 16L21.21 10.82V7.27L20.78 7.01L12 11.98L4.21 7.57L12 3.16L18.47 6.8L19.02 6.45V5.98L12 2L2.79 7.22V7.82L12 13.01L20.27 8.38V10.26L12 14.93L3.26 9.97L2.79 10.22Z" })
      }
    )
  ] });
});
export {
  IconBrandDatabricks
};

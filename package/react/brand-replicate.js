/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-replicate{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-replicate *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-replicate .c{animation:pxi-brand-replicate-c .6s calc(var(--i)*110ms)}@keyframes pxi-brand-replicate-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translate(-1.8px,-1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:translate(.4px,.4px)}100%{transform:none}}}.pxi-brand-replicate path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandReplicate = forwardRef(function IconBrandReplicate2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-replicate", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsxs(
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
        className: className ? `pxi pxi-brand-replicate ${className}` : "pxi pxi-brand-replicate",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", style: { "--i": "2" }, d: "M22 10.55V12.81H14.07V22H11.54V10.55Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", style: { "--i": "1" }, d: "M22 6.28V8.54H9.3V22H6.77V6.28Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", style: { "--i": "0" }, d: "M22 2V4.26H4.53V22H2V2Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandReplicate
};

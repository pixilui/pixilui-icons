/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-jetbrains{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-jetbrains *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-jetbrains .w{animation:pxi-brand-jetbrains-w 1s}@keyframes pxi-brand-jetbrains-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translate(-1px,1px) scale(.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translate(.9px,-.9px) scale(1.04);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:none}}}.pxi-brand-jetbrains .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-jetbrains path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandJetbrains = forwardRef(function IconBrandJetbrains2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-jetbrains", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-jetbrains ${className}` : "pxi pxi-brand-jetbrains",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M3.95 22A1.96 1.96 0 0 1 2 20.04V11.16C2 10.05 2.45 8.97 3.23 8.19L8.2 3.23A4.17 4.17 0 0 1 11.16 2H20.05A1.96 1.96 0 0 1 22 3.95V12.84A4.22 4.22 0 0 1 20.77 15.8L15.8 20.77A4.18 4.18 0 0 1 12.84 22V22ZM11.43 16.29H6.57V17.43H11.43ZM5.3 7.43H16.57V18.69L20.12 15.15A3.28 3.28 0 0 0 21.07 12.84V3.95C21.07 3.39 20.61 2.93 20.05 2.93H11.16A3.25 3.25 0 0 0 8.85 3.88ZM5.14 7.59L3.88 8.85A3.28 3.28 0 0 0 2.93 11.16V20.04C2.93 20.61 3.39 21.07 3.95 21.07H12.84A3.25 3.25 0 0 0 15.15 20.12L16.41 18.86H5.14Z" })
      }
    )
  ] });
});
export {
  IconBrandJetbrains
};

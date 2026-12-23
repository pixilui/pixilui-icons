/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-loom{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-loom *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-loom .w{animation:pxi-brand-loom-w 1.25s}@keyframes pxi-brand-loom-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{transform:rotate(-12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(128deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:rotate(119deg)}100%{transform:rotate(120deg)}}}.pxi-brand-loom .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-loom path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-loom path{fill:#625DF5}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandLoom = forwardRef(function IconBrandLoom2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-loom", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-loom ${className}` : "pxi pxi-brand-loom",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M22 10.89H16.15L21.22 7.96L20.1 6.04L15.04 8.96L17.96 3.9L16.04 2.78L13.11 7.85V2H10.89V7.85L7.96 2.78L6.04 3.9L8.96 8.96L3.9 6.04L2.78 7.96L7.85 10.89H2V13.11H7.85L2.78 16.04L3.9 17.96L8.96 15.04L6.04 20.11L7.96 21.22L10.89 16.15V22H13.11V16.15L16.04 21.22L17.96 20.1L15.04 15.04L20.1 17.96L21.21 16.04L16.15 13.11H22V10.89ZM12 15.03A3.04 3.04 0 1 1 12 8.95A3.04 3.04 0 0 1 12 15.03" })
      }
    )
  ] });
});
export {
  IconBrandLoom
};

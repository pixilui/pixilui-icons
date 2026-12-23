/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-chrome{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-chrome *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-chrome .g{animation:pxi-brand-chrome-g 1.2s}@keyframes pxi-brand-chrome-g{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(-369deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:rotate(-358deg)}100%{transform:rotate(-360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-chrome .e{animation:pxi-brand-chrome-e 1.2s}@keyframes pxi-brand-chrome-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:scale(.72);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:scale(1.08);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}}.pxi-brand-chrome .g{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-chrome path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-chrome path{fill:var(--c)}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandChrome = forwardRef(function IconBrandChrome2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-chrome", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-chrome ${className}` : "pxi pxi-brand-chrome",
        children: /* @__PURE__ */ jsxs("g", { className: "g", children: [
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--c": "#EA4335" }, d: "M12 2C8.84 2 6.03 3.46 4.19 5.75L7.49 11.46A4.54 4.54 0 0 1 12 7.45H20.91A10 10 0 0 0 12 2" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--c": "#34A853" }, d: "M3.61 6.56A9.95 9.95 0 0 0 2 12C2 17.01 5.68 21.16 10.49 21.89L13.79 16.18A4.54 4.54 0 0 1 8.06 14.27Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--c": "#FBBC04" }, d: "M14.73 8.36A4.54 4.54 0 0 1 15.94 14.27L15.94 14.27H15.94L11.48 21.99Q11.74 22 12 22C17.52 22 22 17.52 22 12C22 10.72 21.76 9.49 21.32 8.36Z" }),
          /* @__PURE__ */ jsx("path", { className: "e", style: { "--c": "#4285F4" }, d: "M12 15.64A3.64 3.64 0 1 1 12 8.36A3.64 3.64 0 0 1 12 15.64" })
        ] })
      }
    )
  ] });
});
export {
  IconBrandChrome
};

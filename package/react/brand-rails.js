/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-rails{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-rails *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-rails .w{animation:pxi-brand-rails-w 1.05s}@keyframes pxi-brand-rails-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(1.5deg)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-rails .t{animation:pxi-brand-rails-t .56s calc(var(--i)*55ms)}@keyframes pxi-brand-rails-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translateY(-1.4px) scale(1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateY(.3px)}100%{transform:none}}}.pxi-brand-rails .w{transform-box:view-box;transform-origin:22px 17px}.pxi-brand-rails path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-rails path{fill:#D30001}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandRails = forwardRef(function IconBrandRails2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-rails", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-rails ${className}` : "pxi pxi-brand-rails",
        children: /* @__PURE__ */ jsxs("g", { className: "w", children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.62 18.14H9.58S8.25 12.06 12.66 9.6L12.77 9.55C13.84 9.02 16.86 7.52 21.69 11.09C21.85 10.96 22 10.85 22 10.85S17.41 6.28 12.31 6.79C9.74 7.02 6.59 9.35 4.73 12.44S2.62 18.14 2.62 18.14M9.98 14.13L10.7 14.7Q10.75 14.18 10.88 13.67L10.24 13.16C10.13 13.49 10.05 13.82 9.98 14.13M11.68 11.93L11.26 11.29C11.42 11.09 11.6 10.89 11.81 10.7L12.2 11.3A5 5 0 0 0 11.68 11.93" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "1" }, d: "M9.95 17.48A9.17 9.17 0 0 1 9.85 16.37L10.8 16.72C10.85 17.13 10.93 17.52 11.01 17.86Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "2" }, d: "M3.45 13.89L2.44 13.52C2.27 13.9 2.09 14.34 2 14.58L3.01 14.95C3.13 14.65 3.31 14.21 3.46 13.89" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "3" }, d: "M5.49 9.4L6.12 9.95C5.91 10.17 5.7 10.4 5.52 10.64L4.84 10.06C5.04 9.84 5.26 9.62 5.49 9.4" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "5" }, d: "M13.66 10.25L13.46 9.65C13.68 9.55 13.93 9.45 14.23 9.36L14.43 9.95A5.83 5.83 0 0 0 13.66 10.25M13.03 6.4H13.12L12.94 5.86Q12.53 5.86 12.1 5.91L12.26 6.44A7.5 7.5 0 0 1 13.03 6.4" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "6" }, d: "M16.26 9.71L16.29 9.15C16.58 9.17 16.87 9.2 17.17 9.27L17.13 9.81A5 5 0 0 0 16.26 9.71" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "4" }, d: "M9.45 7.33L9.06 6.72C8.83 6.83 8.61 6.96 8.37 7.1L8.77 7.71C9 7.57 9.22 7.44 9.45 7.33" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "7" }, d: "M17.13 7.28L17.17 6.69C17.09 6.65 16.87 6.54 16.31 6.38L16.28 6.97C16.57 7.06 16.85 7.17 17.13 7.28" })
        ] })
      }
    )
  ] });
});
export {
  IconBrandRails
};

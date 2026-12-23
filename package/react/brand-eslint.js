/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-eslint{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-eslint *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-eslint .o{animation:pxi-brand-eslint-o 1.1s}@keyframes pxi-brand-eslint-o{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(-10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(68deg)}82%{transform:rotate(58deg)}94%{transform:rotate(60deg)}100%{transform:rotate(60deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-eslint .c{animation:pxi-brand-eslint-c 1.1s}@keyframes pxi-brand-eslint-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:scale(1.14);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-brand-eslint .o{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-eslint .c{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-eslint path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-eslint path{fill:#4B32C3}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandEslint = forwardRef(function IconBrandEslint2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-eslint", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-eslint ${className}` : "pxi pxi-brand-eslint",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M8.05 9.61L11.85 7.42A.31 .31 0 0 1 12.15 7.42L15.95 9.61A.31 .31 0 0 1 16.11 9.88V14.26A.31 .31 0 0 1 15.95 14.53L12.15 16.72A.31 .31 0 0 1 11.85 16.72L8.05 14.53A.31 .31 0 0 1 7.89 14.26V9.88A.31 .31 0 0 1 8.05 9.61" }),
          /* @__PURE__ */ jsx("path", { className: "o", d: "M21.88 11.61L17.34 3.71C17.17 3.43 16.87 3.22 16.54 3.22H7.46C7.13 3.22 6.83 3.43 6.66 3.71L2.12 11.59A.94 .94 0 0 0 2.12 12.52L6.66 20.35C6.83 20.64 7.13 20.78 7.46 20.78H16.54C16.87 20.78 17.17 20.64 17.34 20.36L21.88 12.51A.89 .89 0 0 0 21.88 11.61M18.12 15.4A.33 .33 0 0 1 17.95 15.69L12.17 19.02A.33 .33 0 0 1 11.84 19.02L6.05 15.69A.33 .33 0 0 1 5.88 15.4V8.73C5.88 8.62 5.95 8.51 6.05 8.45L11.83 5.12C11.93 5.06 12.06 5.06 12.16 5.12L17.95 8.45A.33 .33 0 0 1 18.12 8.73Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandEslint
};

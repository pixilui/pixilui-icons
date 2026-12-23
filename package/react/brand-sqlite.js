/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-sqlite{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-sqlite *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-sqlite .f{animation:pxi-brand-sqlite-f 1.1s}@keyframes pxi-brand-sqlite-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translate(-1.6px,.4px) rotate(-15deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:translate(.8px,-1px) rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translate(-1px,.3px) rotate(-11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-sqlite .b{animation:pxi-brand-sqlite-b 1.1s}@keyframes pxi-brand-sqlite-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(-.5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:none}}}.pxi-brand-sqlite .f{transform-box:view-box;transform-origin:15px 22px}.pxi-brand-sqlite path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandSqlite = forwardRef(function IconBrandSqlite2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-sqlite", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-sqlite ${className}` : "pxi pxi-brand-sqlite",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M20.07 2.43C19.21 1.67 18.16 1.98 17.14 2.89A7.5 7.5 0 0 0 16.68 3.33C14.92 5.2 13.29 8.65 12.79 11.29C12.98 11.69 13.14 12.2 13.24 12.59A10.83 10.83 0 0 1 13.38 13.17S13.36 13.11 13.3 12.93L13.25 12.8L13.23 12.74C13.11 12.47 12.8 11.91 12.66 11.66C12.54 12.02 12.43 12.35 12.34 12.64C12.75 13.38 12.99 14.64 12.99 14.64S12.97 14.56 12.87 14.28C12.78 14.02 12.33 13.24 12.22 13.06C12.04 13.73 11.97 14.18 12.04 14.29C12.16 14.5 12.28 14.87 12.39 15.28C12.63 16.19 12.79 17.31 12.79 17.31L12.81 17.5A18.33 18.33 0 0 0 12.85 19.79C12.93 20.74 13.08 21.56 13.27 22L13.4 21.93C13.12 21.07 13.01 19.93 13.06 18.62C13.13 16.63 13.59 14.22 14.44 11.7C15.88 7.91 17.87 4.87 19.69 3.42C18.03 4.92 15.78 9.78 15.11 11.57C14.35 13.59 13.82 15.48 13.5 17.29C14.05 15.59 15.85 14.86 15.85 14.86S16.73 13.77 17.76 12.22C17.14 12.36 16.13 12.6 15.79 12.75C15.29 12.96 15.16 13.03 15.16 13.03S16.78 12.04 18.17 11.59C20.08 8.58 22.16 4.31 20.07 2.43" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M4.59 2.89A1.53 1.53 0 0 0 3.06 4.42V18.26A1.53 1.53 0 0 0 4.59 19.79H12.44A19.17 19.17 0 0 1 12.39 17.53C12.39 17.48 12.38 17.41 12.38 17.36A22.5 22.5 0 0 0 11.98 15.38C11.88 14.99 11.76 14.63 11.68 14.5C11.58 14.34 11.6 14.24 11.6 14.14C11.6 14.04 11.61 13.94 11.63 13.82A8.33 8.33 0 0 1 11.82 12.95L12 12.92C11.99 12.89 11.99 12.87 11.98 12.84L11.94 12.53A27.5 27.5 0 0 1 12.26 11.53L12.43 11.51C12.42 11.5 12.42 11.48 12.41 11.47L12.38 11.21C12.9 8.47 14.53 5 16.38 3.05C16.43 2.99 16.49 2.94 16.54 2.89Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandSqlite
};

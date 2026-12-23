/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-yarn{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-yarn *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-yarn .b{animation:pxi-brand-yarn-b 1.1s}@keyframes pxi-brand-yarn-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(-1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateX(1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-yarn .c{animation:pxi-brand-yarn-c 1.1s}@keyframes pxi-brand-yarn-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(-1.4px) rotate(12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateX(1.4px) rotate(-12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}}.pxi-brand-yarn .b{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-yarn .c{transform-box:view-box;transform-origin:12px 19px}.pxi-brand-yarn path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-yarn path{fill:#2C8EBB}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandYarn = forwardRef(function IconBrandYarn2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-yarn", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-yarn ${className}` : "pxi pxi-brand-yarn",
        children: /* @__PURE__ */ jsx("path", { className: "b", d: "M12 2C6.48 2 2 6.48 2 12S6.48 22 12 22S22 17.52 22 12S17.52 2 12 2M12.64 5.42C12.79 5.42 12.94 5.46 13.08 5.55C13.18 5.62 13.32 5.71 13.71 6.51C13.97 6.44 14.1 6.48 14.17 6.5C14.34 6.54 14.47 6.66 14.55 6.81C14.95 7.57 15 8.94 14.83 9.81C14.63 10.84 14.2 11.51 13.89 11.96C14.16 12.24 14.54 12.71 14.82 13.48C15.05 14.13 15.08 14.71 15.05 15.16A5 5 0 0 0 15.55 14.89C16.04 14.58 16.79 14.12 17.68 14.11C18.27 14.1 18.73 14.48 18.8 15.03A1.03 1.03 0 0 1 18.02 16.16C17.47 16.3 17.22 16.4 16.5 16.87C15.47 17.53 14.38 17.9 13.99 18.03A1.42 1.42 0 0 1 13.4 18.31C12.79 18.46 10.68 18.57 10.51 18.57H10.47C9.82 18.57 9.46 18.37 9.27 18.17C8.72 18.44 8.01 18.32 7.5 18.05A.9 .9 0 0 1 7.01 17.09A1 1 0 0 1 6.89 16.93C6.75 16.72 6.45 16.15 6.51 15.31C6.56 14.71 6.97 14.17 7.24 13.88A4.58 4.58 0 0 1 7.58 12C7.84 11.4 8.32 10.88 8.68 10.56C8.42 10.11 8.15 9.42 8.41 8.71C8.6 8.21 8.75 7.93 9.09 7.81H9.09C9.25 7.75 9.41 7.69 9.49 7.6A2.85 2.85 0 0 1 11.41 6.68Q11.45 6.56 11.51 6.44C11.77 5.9 12.04 5.59 12.36 5.47A.83 .83 0 0 1 12.64 5.42ZM12.65 6C12.22 6.02 11.81 7.27 11.81 7.27S10.75 7.1 9.92 8C9.76 8.18 9.53 8.27 9.3 8.36C9.23 8.39 9.15 8.38 8.95 8.92C8.64 9.75 9.47 10.67 9.47 10.67S8.49 11.37 8.12 12.24C7.71 13.19 7.84 14.12 7.84 14.12S7.14 14.73 7.09 15.36C7.05 15.91 7.2 16.36 7.37 16.62C7.56 16.91 7.8 16.77 7.8 16.77S7.33 17.31 7.77 17.54C8.17 17.75 8.84 17.87 9.19 17.51C9.45 17.25 9.5 16.68 9.6 16.44C9.62 16.39 9.7 16.54 9.77 16.61C9.85 16.69 9.99 16.77 9.99 16.77S9.36 17.04 9.62 17.66C9.71 17.87 10.01 18 10.51 17.99C10.7 17.99 12.73 17.88 13.27 17.75C13.58 17.67 13.69 17.51 13.69 17.51S15 17.15 16.19 16.38C16.95 15.88 17.27 15.75 17.89 15.6C18.39 15.48 18.36 14.68 17.68 14.7C16.99 14.7 16.37 15.06 15.85 15.38C14.88 15.98 14.4 15.94 14.4 15.94L14.39 15.92C14.32 15.81 14.7 14.84 14.28 13.68C13.82 12.42 13.1 12.12 13.16 12.02C13.4 11.6 14.02 10.94 14.27 9.7C14.41 8.95 14.38 7.72 14.04 7.08C13.98 6.96 13.43 7.28 13.43 7.28S12.92 6.14 12.78 6.04A.23 .23 0 0 0 12.65 6Z" })
      }
    )
  ] });
});
export {
  IconBrandYarn
};

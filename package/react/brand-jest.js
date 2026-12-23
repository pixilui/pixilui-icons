/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-jest{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-jest *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-jest .w{animation:pxi-brand-jest-w 1.1s}@keyframes pxi-brand-jest-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:rotate(-10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:rotate(2deg)}96%{transform:none}}}.pxi-brand-jest .w{transform-box:view-box;transform-origin:15px 2.5px}.pxi-brand-jest path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-jest path{fill:#C21325}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandJest = forwardRef(function IconBrandJest2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-jest", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-jest ${className}` : "pxi pxi-brand-jest",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M20.54 11.85A2.6 2.6 0 0 0 18.6 9.34L21.09 2H8.75L11.25 9.36A2.6 2.6 0 0 0 9.38 11.85A2.6 2.6 0 0 0 10.47 13.97A6.92 6.92 0 0 1 9.57 15A6.75 6.75 0 0 1 7.45 16.38C6.75 15.91 6.45 15.08 6.72 14.34A2.59 2.59 0 0 0 5.96 9.27A2.6 2.6 0 0 0 3.37 11.87C3.37 12.57 3.66 13.22 4.12 13.68Q4.06 13.8 4 13.93C3.61 14.73 3.17 15.64 3 16.65C2.67 18.68 3.22 20.3 4.55 21.22A4.25 4.25 0 0 0 7 22C8.52 22 10.07 21.24 11.56 20.49C12.63 19.97 13.73 19.42 14.81 19.15C15.21 19.05 15.63 19 16.07 18.93C16.96 18.8 17.88 18.67 18.71 18.19A3.73 3.73 0 0 0 20.52 15.61C20.67 14.79 20.52 13.95 20.15 13.22C20.4 12.82 20.54 12.35 20.54 11.85ZM19.41 11.85C19.41 12.65 18.76 13.31 17.96 13.31A1.46 1.46 0 0 1 17.05 10.7L17.06 10.7Q17.13 10.65 17.21 10.59S17.21 10.59 17.21 10.59C17.24 10.58 17.26 10.56 17.28 10.55C17.29 10.55 17.29 10.54 17.3 10.54Q17.34 10.52 17.38 10.51Q17.43 10.49 17.46 10.47C17.47 10.47 17.47 10.47 17.48 10.47C17.5 10.46 17.53 10.45 17.55 10.44C17.55 10.44 17.57 10.44 17.57 10.44C17.6 10.43 17.62 10.43 17.65 10.42H17.66L17.75 10.4C17.75 10.4 17.76 10.4 17.77 10.4C17.79 10.4 17.81 10.39 17.84 10.39H17.87C17.9 10.39 17.93 10.38 17.96 10.38H18.04C18.06 10.38 18.08 10.38 18.1 10.39H18.11Q18.18 10.4 18.25 10.41A1.47 1.47 0 0 1 19.41 11.85ZM10.37 3.16H19.48L17.39 9.33C17.3 9.34 17.21 9.37 17.13 9.4L14.93 4.91L12.72 9.37C12.63 9.34 12.54 9.33 12.45 9.31ZM14.51 11.35A2.58 2.58 0 0 0 13.73 9.96L14.93 7.54L16.14 10.01C15.78 10.37 15.52 10.83 15.41 11.35ZM11.61 10.43C11.64 10.43 11.66 10.42 11.69 10.41H11.71C11.73 10.41 11.75 10.41 11.78 10.4H11.8C11.82 10.4 11.84 10.4 11.86 10.4H12.09C12.11 10.4 12.13 10.4 12.15 10.4C12.16 10.4 12.16 10.4 12.18 10.41C12.2 10.41 12.22 10.41 12.24 10.42Q12.25 10.42 12.26 10.42L12.34 10.44H12.35Q12.38 10.45 12.42 10.47C12.42 10.47 12.43 10.47 12.44 10.47C12.46 10.48 12.48 10.48 12.5 10.49C12.51 10.49 12.51 10.5 12.52 10.5C12.54 10.51 12.56 10.52 12.59 10.53H12.59A.33 .33 0 0 1 12.67 10.57H12.67C12.7 10.58 12.72 10.6 12.74 10.61C12.75 10.61 12.75 10.62 12.75 10.62C12.78 10.63 12.8 10.64 12.82 10.66L12.82 10.66C12.89 10.71 12.96 10.77 13.02 10.83L13.03 10.84A1.46 1.46 0 0 1 13.43 11.84A1.46 1.46 0 0 1 10.51 11.84A1.45 1.45 0 0 1 11.61 10.43M5.91 10.39C6.72 10.39 7.37 11.04 7.37 11.85S6.72 13.31 5.91 13.31S4.45 12.65 4.45 11.85S5.11 10.39 5.91 10.39M19.38 15.41A2.56 2.56 0 0 1 18.12 17.19C17.49 17.55 16.72 17.67 15.9 17.78A14.17 14.17 0 0 0 14.53 18.03C13.33 18.32 12.17 18.9 11.05 19.46C9.61 20.17 8.26 20.84 7 20.84A3.04 3.04 0 0 1 5.2 20.27C3.93 19.39 3.99 17.74 4.14 16.83C4.28 15.99 4.67 15.2 5.04 14.44C5.07 14.39 5.08 14.35 5.11 14.3Q5.3 14.37 5.51 14.41C5.29 15.64 5.91 16.9 7.13 17.53L7.35 17.65L7.58 17.56C8.6 17.2 9.54 16.61 10.36 15.83A7.75 7.75 0 0 0 11.57 14.4C11.7 14.43 11.83 14.43 11.97 14.43A2.6 2.6 0 0 0 14.47 12.49H15.45A2.59 2.59 0 0 0 17.96 14.43C18.44 14.43 18.88 14.3 19.26 14.07C19.41 14.51 19.46 14.96 19.38 15.41" })
      }
    )
  ] });
});
export {
  IconBrandJest
};

/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-mysql{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-mysql *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-mysql .d{animation:pxi-brand-mysql-d 1.1s}@keyframes pxi-brand-mysql-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(1px) rotate(8deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translate(-1.6px,-2.2px) rotate(-20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translate(.5px,.5px) rotate(7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-mysql .l{animation:pxi-brand-mysql-l .56s calc(var(--i)*60ms)}@keyframes pxi-brand-mysql-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translateY(.9px);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:translateY(-.9px);animation-timing-function:cubic-bezier(.45,0,.2,1)}100%{transform:none}}}.pxi-brand-mysql .d{transform-box:view-box;transform-origin:16px 9px}.pxi-brand-mysql path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-mysql path{fill:#4479A1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandMysql = forwardRef(function IconBrandMysql2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-mysql", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-mysql ${className}` : "pxi pxi-brand-mysql",
        children: [
          /* @__PURE__ */ jsx("path", { className: "d", d: "M15.67 6.58C15.58 6.58 15.51 6.6 15.44 6.61V6.62H15.45C15.5 6.71 15.58 6.77 15.63 6.85C15.68 6.94 15.72 7.03 15.76 7.12L15.77 7.1C15.85 7.05 15.89 6.96 15.89 6.83C15.86 6.79 15.85 6.75 15.82 6.71C15.79 6.65 15.72 6.63 15.67 6.58ZM21.35 11.43C20.91 11.41 20.56 11.46 20.27 11.58C20.19 11.62 20.06 11.62 20.04 11.72C20.09 11.77 20.1 11.84 20.14 11.9C20.2 12.01 20.32 12.16 20.42 12.24Q20.6 12.38 20.78 12.5C21 12.63 21.24 12.71 21.45 12.84C21.58 12.92 21.7 13.02 21.82 13.11C21.88 13.15 21.92 13.22 22 13.25V13.23C21.96 13.18 21.95 13.11 21.91 13.05C21.86 13 21.8 12.95 21.75 12.89A2.67 2.67 0 0 0 21.17 12.33C20.99 12.21 20.6 12.04 20.52 11.83L20.51 11.82C20.64 11.81 20.78 11.77 20.9 11.73C21.09 11.68 21.26 11.7 21.46 11.65Q21.59 11.61 21.72 11.57V11.52C21.62 11.42 21.55 11.28 21.44 11.19A7.5 7.5 0 0 0 20.52 10.5C20.35 10.39 20.13 10.32 19.94 10.22C19.88 10.19 19.77 10.17 19.73 10.12C19.63 10 19.57 9.84 19.5 9.69A15 15 0 0 1 19.04 8.72C18.94 8.5 18.88 8.29 18.76 8.09C18.18 7.14 17.56 6.56 16.6 6C16.4 5.89 16.15 5.84 15.89 5.77C15.75 5.77 15.61 5.76 15.47 5.75C15.38 5.71 15.29 5.61 15.21 5.56C14.9 5.36 14.08 4.92 13.84 5.5C13.7 5.86 14.07 6.21 14.2 6.4C14.29 6.52 14.41 6.67 14.48 6.81C14.52 6.91 14.53 7.01 14.57 7.11C14.66 7.36 14.74 7.63 14.86 7.86C14.92 7.97 14.99 8.1 15.06 8.2C15.11 8.26 15.19 8.29 15.2 8.39C15.12 8.5 15.12 8.67 15.07 8.81C14.87 9.44 14.95 10.22 15.24 10.68C15.33 10.82 15.54 11.13 15.82 11.01C16.07 10.91 16.02 10.59 16.09 10.31C16.11 10.25 16.1 10.2 16.13 10.16V10.17C16.21 10.33 16.29 10.48 16.36 10.63C16.53 10.91 16.83 11.19 17.08 11.38C17.21 11.48 17.32 11.65 17.49 11.71V11.7H17.47C17.44 11.65 17.39 11.63 17.34 11.59A2.92 2.92 0 0 1 17.05 11.25A7.5 7.5 0 0 1 16.43 10.24C16.34 10.06 16.26 9.88 16.19 9.7C16.16 9.64 16.16 9.54 16.1 9.5C16.02 9.62 15.89 9.73 15.83 9.88C15.73 10.12 15.72 10.42 15.68 10.72C15.65 10.73 15.67 10.72 15.65 10.73C15.48 10.69 15.41 10.51 15.35 10.35C15.18 9.95 15.15 9.32 15.3 8.86C15.34 8.75 15.5 8.38 15.44 8.27C15.4 8.16 15.29 8.1 15.23 8.01A2.08 2.08 0 0 1 15.03 7.66C14.9 7.35 14.83 7 14.69 6.69C14.62 6.55 14.5 6.39 14.41 6.26C14.3 6.11 14.19 6.01 14.1 5.83C14.07 5.77 14.03 5.67 14.08 5.6C14.09 5.56 14.11 5.54 14.16 5.53C14.23 5.47 14.44 5.54 14.51 5.58C14.71 5.66 14.89 5.74 15.06 5.86C15.14 5.91 15.22 6.02 15.32 6.04H15.44C15.62 6.08 15.82 6.06 15.99 6.1C16.28 6.2 16.55 6.34 16.79 6.49A4.96 4.96 0 0 1 18.52 8.39C18.59 8.52 18.62 8.64 18.68 8.77C18.8 9.05 18.94 9.32 19.06 9.59C19.18 9.85 19.29 10.12 19.46 10.34C19.54 10.45 19.88 10.52 20.03 10.58C20.14 10.63 20.31 10.67 20.41 10.73C20.6 10.85 20.79 10.98 20.97 11.11C21.06 11.17 21.34 11.31 21.35 11.43" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "0" }, d: "M6.81 17.58H6.04A42.5 42.5 0 0 0 5.81 13.9H5.8L4.63 17.58H4.04L2.88 13.9H2.87A60.83 60.83 0 0 0 2.7 17.58H2Q2.07 15.12 2.34 12.97H3.3L4.41 16.36H4.42L5.54 12.97H6.45Q6.76 15.49 6.81 17.58Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "1" }, d: "M10.16 14.18Q9.68 16.74 8.91 17.9Q8.31 18.79 7.59 18.79Q7.4 18.79 7.12 18.68V18.26Q7.26 18.29 7.44 18.29Q7.78 18.29 7.98 18.1Q8.23 17.88 8.23 17.6Q8.23 17.4 8.04 16.81L7.19 14.18H7.95L8.56 16.15Q8.76 16.82 8.73 17.08Q9.23 15.75 9.42 14.18Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "4" }, d: "M20.43 17.58H18.23V12.97H18.97V17.01H20.43Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "3" }, d: "M17.66 17.69L16.81 17.28Q16.93 17.18 17.03 17.07Q17.57 16.43 17.57 15.19Q17.57 12.9 15.77 12.9Q14.89 12.9 14.39 13.48Q13.86 14.12 13.86 15.35Q13.86 16.57 14.33 17.14Q14.77 17.65 15.65 17.65Q15.98 17.65 16.26 17.57L17.36 18.21L17.66 17.69ZM14.92 16.66Q14.64 16.21 14.64 15.21Q14.64 13.47 15.69 13.47Q16.25 13.47 16.51 13.89Q16.79 14.34 16.79 15.32Q16.79 17.08 15.73 17.08Q15.17 17.08 14.91 16.66Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "2" }, d: "M13.54 16.3Q13.54 16.89 13.11 17.27Q12.68 17.64 11.95 17.64C11.5 17.64 11.07 17.5 10.64 17.21L10.84 16.81Q11.39 17.09 11.83 17.09Q12.24 17.09 12.48 16.91A.62 .62 0 0 0 12.73 16.39C12.73 16.12 12.54 15.88 12.19 15.69C11.87 15.51 11.22 15.14 11.22 15.14C10.87 14.89 10.7 14.61 10.7 14.16Q10.7 13.6 11.09 13.26Q11.48 12.91 12.11 12.91Q12.75 12.91 13.27 13.25L13.09 13.65A2.25 2.25 0 0 0 12.21 13.46Q11.85 13.46 11.66 13.63A.57 .57 0 0 0 11.46 14.07C11.46 14.34 11.65 14.57 12.01 14.77C12.34 14.95 13 15.33 13 15.33C13.36 15.59 13.54 15.86 13.54 16.3Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandMysql
};

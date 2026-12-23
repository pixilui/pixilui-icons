/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-rust{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-rust *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-rust .w{animation:pxi-brand-rust-w 1.1s}@keyframes pxi-brand-rust-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}8%{transform:rotate(-10deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:rotate(126deg)}36%{transform:rotate(120deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:rotate(246deg)}62%{transform:rotate(240deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:rotate(366deg)}94%{transform:rotate(360deg)}100%{transform:rotate(360deg)}}}.pxi-brand-rust .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-rust path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandRust = forwardRef(function IconBrandRust2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-rust", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-rust ${className}` : "pxi pxi-brand-rust",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M21.86 11.75L21.02 11.23L21 10.99L21.72 10.32A.29 .29 0 0 0 21.62 9.83L20.7 9.49A7.5 7.5 0 0 0 20.63 9.25L21.21 8.45A.29 .29 0 0 0 21.02 8L20.05 7.84A7.5 7.5 0 0 0 19.93 7.62L20.34 6.73A.28 .28 0 0 0 20.31 6.45A.29 .29 0 0 0 20.06 6.32L19.08 6.35A5.83 5.83 0 0 0 18.92 6.16L19.15 5.2A.29 .29 0 0 0 18.8 4.85L17.84 5.08L17.65 4.92L17.68 3.94A.29 .29 0 0 0 17.27 3.66L16.38 4.07L16.16 3.96L16 2.98A.29 .29 0 0 0 15.55 2.8L14.75 3.37A7.5 7.5 0 0 0 14.51 3.3L14.16 2.38A.29 .29 0 0 0 13.68 2.28L13.01 3A7.5 7.5 0 0 0 12.77 2.98L12.25 2.14A.29 .29 0 0 0 11.75 2.14L11.24 2.98L10.99 3L10.32 2.28A.29 .29 0 0 0 9.84 2.38L9.49 3.3L9.25 3.37L8.45 2.8A.29 .29 0 0 0 8 2.98L7.84 3.96A7.5 7.5 0 0 0 7.62 4.07L6.73 3.67A.29 .29 0 0 0 6.32 3.94L6.35 4.93A6.67 6.67 0 0 0 6.16 5.08L5.2 4.85A.29 .29 0 0 0 4.85 5.2L5.08 6.16L4.92 6.35L3.94 6.32A.29 .29 0 0 0 3.66 6.73L4.07 7.62A7.5 7.5 0 0 0 3.96 7.84L2.98 8A.29 .29 0 0 0 2.8 8.45L3.37 9.25L3.3 9.49L2.38 9.83A.29 .29 0 0 0 2.28 10.32L3 10.99A7.5 7.5 0 0 0 2.98 11.23L2.14 11.75A.29 .29 0 0 0 2.14 12.24L2.98 12.76Q2.99 12.89 3 13.01L2.28 13.68A.29 .29 0 0 0 2.38 14.16L3.3 14.51Q3.33 14.63 3.37 14.75L2.8 15.55A.29 .29 0 0 0 2.99 16L3.96 16.16Q4.01 16.27 4.07 16.38L3.67 17.27A.29 .29 0 0 0 3.94 17.68L4.92 17.65Q5 17.74 5.08 17.84L4.86 18.8A.29 .29 0 0 0 5.2 19.14L6.16 18.92Q6.26 19 6.35 19.07L6.32 20.06A.29 .29 0 0 0 6.73 20.33L7.62 19.92Q7.73 19.99 7.84 20.04L8 21.01A.29 .29 0 0 0 8.45 21.2L9.25 20.63A7.5 7.5 0 0 0 9.49 20.7L9.84 21.62A.29 .29 0 0 0 10.32 21.72L10.99 21L11.24 21.02L11.76 21.86A.29 .29 0 0 0 12.25 21.86L12.77 21.02Q12.89 21.01 13.01 21L13.68 21.72A.29 .29 0 0 0 14.17 21.62L14.51 20.7A7.5 7.5 0 0 0 14.75 20.63L15.55 21.2A.29 .29 0 0 0 16 21.01L16.16 20.04L16.38 19.93L17.27 20.33A.29 .29 0 0 0 17.68 20.06L17.65 19.07A5.83 5.83 0 0 0 17.84 18.92L18.8 19.14A.29 .29 0 0 0 19.15 18.8L18.92 17.84Q19 17.74 19.08 17.65L20.06 17.68A.29 .29 0 0 0 20.34 17.27L19.93 16.38Q19.99 16.27 20.04 16.16L21.02 16A.29 .29 0 0 0 21.2 15.55L20.63 14.75L20.7 14.51L21.62 14.16A.29 .29 0 0 0 21.72 13.68L21 13.01Q21.01 12.89 21.02 12.76L21.86 12.24A.29 .29 0 0 0 21.86 11.75ZM16.24 18.71A.59 .59 0 0 1 16.49 17.55A.59 .59 0 1 1 16.24 18.71ZM15.96 16.79A.54 .54 0 0 0 15.32 17.2L15.02 18.59A7.25 7.25 0 0 1 12 19.24A7.25 7.25 0 0 1 8.92 18.57L8.62 17.18A.54 .54 0 0 0 7.98 16.76L6.75 17.02A7.5 7.5 0 0 1 6.12 16.27H12.09C12.16 16.27 12.21 16.26 12.21 16.2V14.09C12.21 14.03 12.16 14.01 12.09 14.01H10.35V12.67H12.24C12.41 12.67 13.16 12.72 13.4 13.68C13.47 13.98 13.64 14.94 13.75 15.24C13.86 15.59 14.32 16.27 14.81 16.27H17.78A.83 .83 0 0 0 17.89 16.26A7.5 7.5 0 0 1 17.21 17.06ZM7.7 18.69A.59 .59 0 1 1 7.45 17.52A.59 .59 0 0 1 7.7 18.69M5.43 9.5A.59 .59 0 1 1 4.35 9.98A.59 .59 0 0 1 5.43 9.5M4.74 11.15L6.02 10.58A.54 .54 0 0 0 6.29 9.86L6.03 9.27H7.06V13.94H4.97A7.33 7.33 0 0 1 4.74 11.15ZM10.35 10.7V9.32H12.82C12.94 9.32 13.72 9.47 13.72 10.04C13.72 10.52 13.12 10.7 12.64 10.7ZM19.31 11.93Q19.31 12.21 19.29 12.48H18.54C18.47 12.48 18.44 12.53 18.44 12.6V12.94C18.44 13.76 17.98 13.93 17.58 13.98C17.2 14.02 16.77 13.82 16.72 13.58C16.5 12.32 16.12 12.05 15.53 11.58C16.27 11.11 17.03 10.43 17.03 9.5C17.03 8.51 16.35 7.88 15.88 7.57C15.23 7.14 14.51 7.06 14.31 7.06H6.56A7.31 7.31 0 0 1 10.65 4.75L11.56 5.71A.54 .54 0 0 0 12.33 5.73L13.35 4.75A7.32 7.32 0 0 1 18.35 8.31L17.65 9.89A.54 .54 0 0 0 17.93 10.61L19.27 11.21Q19.31 11.57 19.31 11.93ZM11.56 3.93A.59 .59 0 1 1 12.38 4.79A.59 .59 0 0 1 11.56 3.94M18.51 9.53A.59 .59 0 0 1 19.29 9.23A.59 .59 0 1 1 18.51 9.53Z" })
      }
    )
  ] });
});
export {
  IconBrandRust
};

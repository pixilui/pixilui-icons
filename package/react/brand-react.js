/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-react{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-react *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-react .o{animation:pxi-brand-react-o 1.35s}@keyframes pxi-brand-react-o{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(188deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:rotate(178deg)}100%{transform:rotate(180deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-react .n{animation:pxi-brand-react-n 1.35s}@keyframes pxi-brand-react-n{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scale(.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:scale(1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}}.pxi-brand-react .o{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-react path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-react path{fill:#61DAFB}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandReact = forwardRef(function IconBrandReact2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-react", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-react ${className}` : "pxi pxi-brand-react",
        children: [
          /* @__PURE__ */ jsx("path", { className: "n", d: "M13.86 12A1.86 1.86 0 0 1 12 13.87A1.86 1.86 0 0 1 10.13 12A1.86 1.86 0 0 1 12 10.14A1.86 1.86 0 0 1 13.86 12" }),
          /* @__PURE__ */ jsx("path", { className: "o", d: "M16.07 3.1C14.94 3.1 13.48 3.9 11.99 5.28C10.51 3.9 9.04 3.11 7.92 3.11C7.58 3.11 7.27 3.19 7 3.34C5.85 4 5.6 6.06 6.19 8.65C3.65 9.43 2 10.68 2 12C2 13.33 3.66 14.58 6.2 15.36C5.62 17.96 5.88 20.02 7.03 20.68C7.29 20.83 7.6 20.91 7.94 20.91C9.07 20.91 10.53 20.11 12.02 18.72C13.5 20.1 14.97 20.89 16.09 20.89C16.43 20.89 16.74 20.82 17.01 20.66C18.16 20 18.41 17.94 17.82 15.36C20.35 14.58 22 13.33 22 12C22 10.68 20.34 9.42 17.8 8.64C18.38 6.05 18.12 3.99 16.97 3.33A1.81 1.81 0 0 0 16.06 3.09ZM16.06 4V4.01C16.25 4.01 16.4 4.04 16.53 4.11C17.08 4.43 17.32 5.64 17.13 7.2C17.09 7.58 17.02 7.99 16.93 8.4A19.58 19.58 0 0 0 14.34 7.96A20 20 0 0 0 12.64 5.92C13.97 4.68 15.21 4.01 16.06 4ZM7.92 4.02C8.76 4.02 10.01 4.69 11.34 5.92C10.77 6.52 10.2 7.2 9.66 7.96A19.17 19.17 0 0 0 7.07 8.4A12.5 12.5 0 0 1 6.86 7.22C6.66 5.66 6.9 4.45 7.45 4.13C7.61 4.06 7.78 4.03 7.92 4.02ZM11.99 6.56Q12.56 7.15 13.12 7.87C12.75 7.85 12.38 7.84 12 7.84Q11.42 7.84 10.87 7.87C11.23 7.39 11.61 6.95 11.99 6.56ZM12 8.75C12.62 8.75 13.23 8.78 13.84 8.83Q14.34 9.56 14.82 10.38Q15.29 11.18 15.67 12C15.41 12.54 15.13 13.09 14.82 13.62C14.51 14.17 14.18 14.7 13.84 15.18A21.33 21.33 0 0 1 10.16 15.19A22.5 22.5 0 0 1 9.18 13.64Q8.71 12.84 8.33 12.02A20.83 20.83 0 0 1 9.18 10.39C9.49 9.84 9.82 9.32 10.16 8.83A20.83 20.83 0 0 1 12 8.75ZM8.97 8.96C8.77 9.28 8.57 9.6 8.38 9.93Q8.1 10.42 7.86 10.91C7.63 10.36 7.45 9.81 7.29 9.28C7.83 9.16 8.39 9.05 8.97 8.96ZM15.02 8.96Q15.89 9.09 16.69 9.28C16.54 9.81 16.36 10.35 16.14 10.89A21.67 21.67 0 0 0 15.02 8.96ZM17.57 9.52Q18.18 9.71 18.72 9.94C20.16 10.56 21.1 11.36 21.1 12C21.09 12.64 20.16 13.45 18.71 14.06C18.36 14.21 17.98 14.35 17.59 14.48A20 20 0 0 0 16.67 11.99C17.04 11.15 17.34 10.32 17.57 9.52ZM6.41 9.53C6.64 10.33 6.95 11.16 7.33 12.01A19.17 19.17 0 0 0 6.42 14.48C6.02 14.36 5.64 14.22 5.28 14.06C3.84 13.45 2.9 12.64 2.9 12S3.84 10.55 5.28 9.94C5.63 9.79 6.01 9.65 6.41 9.53M16.14 13.09C16.36 13.64 16.55 14.19 16.71 14.72C16.17 14.85 15.61 14.96 15.03 15.04A21.67 21.67 0 0 0 16.14 13.09ZM7.86 13.11C8.02 13.44 8.2 13.76 8.39 14.09Q8.68 14.58 8.98 15.04A18.33 18.33 0 0 1 7.3 14.72C7.45 14.2 7.64 13.65 7.85 13.11ZM16.93 15.6C17.03 16.01 17.1 16.41 17.15 16.79C17.34 18.34 17.1 19.55 16.55 19.88C16.43 19.95 16.27 19.98 16.08 19.98C15.24 19.98 13.99 19.31 12.66 18.08C13.23 17.48 13.8 16.8 14.34 16.05C15.26 15.95 16.13 15.8 16.93 15.6ZM7.08 15.61C7.88 15.8 8.75 15.95 9.66 16.05C10.21 16.81 10.79 17.49 11.36 18.09C10.03 19.33 8.78 20 7.94 20A1 1 0 0 1 7.47 19.89C6.92 19.58 6.68 18.36 6.87 16.81C6.91 16.42 6.98 16.02 7.07 15.61ZM10.88 16.14Q11.43 16.17 12 16.17Q12.57 16.17 13.13 16.14C12.76 16.62 12.38 17.05 12.01 17.45Q11.44 16.86 10.88 16.14" })
        ]
      }
    )
  ] });
});
export {
  IconBrandReact
};

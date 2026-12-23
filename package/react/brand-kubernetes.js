/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-kubernetes{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-kubernetes *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-kubernetes .w{animation:pxi-brand-kubernetes-w 1.15s}@keyframes pxi-brand-kubernetes-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(38deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:rotate(1deg)}100%{transform:none}}}.pxi-brand-kubernetes .w{transform-box:view-box;transform-origin:12px 12.2px}.pxi-brand-kubernetes path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-kubernetes path{fill:#326CE5}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandKubernetes = forwardRef(function IconBrandKubernetes2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-kubernetes", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-kubernetes ${className}` : "pxi pxi-brand-kubernetes",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M10.5 13.96L10.51 13.97L9.68 15.98A4.31 4.31 0 0 1 7.95 13.81L10.1 13.45L10.1 13.45A.37 .37 0 0 1 10.5 13.96ZM9.81 12.18A.37 .37 0 0 0 9.95 11.55L9.96 11.55L8.32 10.08A4.28 4.28 0 0 0 7.71 12.8L9.81 12.19ZM10.76 10.53A.37 .37 0 0 0 11.35 10.25L11.35 10.25L11.48 8.07A4.28 4.28 0 0 0 8.97 9.27L10.76 10.54ZM11.4 12.83L12 13.12L12.6 12.83L12.75 12.18L12.33 11.66H11.66L11.25 12.18L11.4 12.83ZM12.65 10.25A.37 .37 0 0 0 13.23 10.53L13.24 10.53L15.01 9.27A4.33 4.33 0 0 0 12.52 8.07L12.64 10.25ZM21.71 15.22L16.9 21.21A1.33 1.33 0 0 1 15.86 21.7L8.14 21.7A1.33 1.33 0 0 1 7.1 21.21L2.29 15.22A1.32 1.32 0 0 1 2.03 14.11L3.75 6.64C3.84 6.25 4.1 5.92 4.47 5.75L11.42 2.43A1.33 1.33 0 0 1 12.57 2.43L19.53 5.75C19.89 5.92 20.16 6.25 20.25 6.64L21.97 14.11C22.06 14.5 21.96 14.91 21.71 15.22M18.97 13.51C18.93 13.5 18.88 13.49 18.85 13.48C18.7 13.45 18.59 13.46 18.45 13.45C18.16 13.42 17.92 13.39 17.7 13.32C17.62 13.29 17.55 13.19 17.52 13.14L17.36 13.1A5.42 5.42 0 0 0 17.27 11.15A5.42 5.42 0 0 0 16.49 9.35C16.53 9.31 16.61 9.24 16.64 9.22C16.64 9.14 16.64 9.06 16.71 8.98C16.88 8.83 17.08 8.7 17.33 8.55C17.45 8.48 17.56 8.43 17.68 8.34C17.71 8.32 17.74 8.29 17.77 8.27C17.97 8.11 18.02 7.84 17.87 7.66S17.45 7.46 17.25 7.62C17.22 7.64 17.19 7.67 17.16 7.69C17.05 7.79 16.98 7.88 16.88 7.98C16.68 8.19 16.51 8.37 16.32 8.49C16.24 8.54 16.12 8.52 16.07 8.52L15.91 8.63A5.46 5.46 0 0 0 12.46 6.96L12.45 6.78C12.39 6.73 12.33 6.68 12.31 6.57C12.29 6.35 12.32 6.1 12.36 5.81C12.38 5.68 12.41 5.57 12.42 5.42C12.42 5.39 12.42 5.34 12.42 5.3C12.42 5.05 12.23 4.84 12 4.84C11.77 4.84 11.58 5.05 11.58 5.3L11.58 5.31C11.58 5.35 11.58 5.39 11.58 5.42C11.59 5.57 11.62 5.68 11.64 5.81C11.67 6.1 11.7 6.35 11.69 6.57A.46 .46 0 0 1 11.55 6.78L11.54 6.96A5.35 5.35 0 0 0 8.07 8.63L7.92 8.52C7.84 8.53 7.77 8.56 7.67 8.5C7.49 8.37 7.32 8.2 7.11 7.99C7.02 7.89 6.95 7.8 6.84 7.7L6.74 7.63A.5 .5 0 0 0 6.45 7.52A.4 .4 0 0 0 6.12 7.66C5.98 7.84 6.03 8.12 6.23 8.28L6.23 8.28L6.32 8.35C6.44 8.44 6.54 8.48 6.66 8.55C6.91 8.71 7.12 8.84 7.28 8.99C7.35 9.06 7.36 9.18 7.37 9.23L7.5 9.35A5.38 5.38 0 0 0 6.65 13.1L6.48 13.15C6.43 13.21 6.36 13.31 6.3 13.33C6.08 13.4 5.84 13.43 5.55 13.46C5.41 13.47 5.3 13.46 5.15 13.49C5.12 13.5 5.08 13.51 5.04 13.51L5.04 13.52L5.03 13.52C4.78 13.58 4.63 13.8 4.68 14.02C4.73 14.25 4.97 14.38 5.22 14.33L5.22 14.33L5.23 14.33L5.34 14.3C5.48 14.26 5.58 14.21 5.71 14.16C5.99 14.06 6.21 13.98 6.44 13.94C6.53 13.94 6.63 14 6.68 14.03L6.86 14A5.42 5.42 0 0 0 9.26 16.99L9.18 17.18C9.21 17.25 9.24 17.34 9.22 17.41C9.14 17.62 9 17.84 8.84 18.09C8.77 18.2 8.69 18.29 8.62 18.42C8.6 18.45 8.58 18.5 8.56 18.53C8.46 18.76 8.54 19.03 8.74 19.12C8.95 19.22 9.21 19.12 9.32 18.89V18.89C9.33 18.86 9.36 18.81 9.37 18.78C9.43 18.65 9.45 18.53 9.49 18.4C9.6 18.12 9.66 17.83 9.81 17.65C9.85 17.6 9.92 17.58 9.99 17.57L10.08 17.39A5.38 5.38 0 0 0 13.93 17.4L14.01 17.56C14.09 17.59 14.16 17.6 14.23 17.69C14.34 17.89 14.42 18.12 14.51 18.39C14.55 18.52 14.57 18.64 14.63 18.77C14.65 18.81 14.67 18.85 14.68 18.88C14.8 19.11 15.05 19.22 15.26 19.12C15.47 19.02 15.54 18.75 15.44 18.53C15.42 18.49 15.4 18.45 15.38 18.41C15.31 18.28 15.24 18.2 15.16 18.08C15 17.84 14.87 17.63 14.79 17.42C14.76 17.31 14.8 17.25 14.82 17.18C14.81 17.16 14.77 17.06 14.75 17.01A5.42 5.42 0 0 0 17.15 13.99C17.21 14 17.3 14.01 17.33 14.02C17.39 13.98 17.45 13.93 17.56 13.93C17.79 13.97 18.01 14.05 18.29 14.15C18.42 14.2 18.52 14.25 18.66 14.29C18.69 14.3 18.74 14.31 18.77 14.32L18.78 14.32L18.78 14.32C19.03 14.37 19.27 14.24 19.32 14.01C19.37 13.79 19.21 13.57 18.97 13.51M15.67 10.08L14.04 11.54V11.54A.37 .37 0 0 0 14.19 12.17L14.19 12.18L16.29 12.79A4.33 4.33 0 0 0 16.2 11.39A4.33 4.33 0 0 0 15.67 10.08ZM12.32 14.52A.37 .37 0 0 0 11.99 14.33A.37 .37 0 0 0 11.68 14.52H11.67L10.62 16.43A4.3 4.3 0 0 0 13.39 16.44L12.33 14.52ZM13.9 13.44A.37 .37 0 0 0 13.67 13.47A.37 .37 0 0 0 13.49 13.95L13.49 13.95L14.33 15.99A4.29 4.29 0 0 0 16.07 13.81L13.9 13.44Z" })
      }
    )
  ] });
});
export {
  IconBrandKubernetes
};

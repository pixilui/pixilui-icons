/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-huggingface{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-huggingface *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-huggingface .f{animation:pxi-brand-huggingface-f 1.15s}@keyframes pxi-brand-huggingface-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translateY(-.8px) scale(1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateY(.5px) scale(.96,.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-huggingface .l{animation:pxi-brand-huggingface-l 1.15s}@keyframes pxi-brand-huggingface-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(-1.6px,.4px) rotate(-30deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translate(1.6px,-1px) rotate(12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-huggingface .r{animation:pxi-brand-huggingface-r 1.15s}@keyframes pxi-brand-huggingface-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(1.6px,.4px) rotate(30deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translate(-1.6px,-1px) rotate(-12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-brand-huggingface .l{transform-box:view-box;transform-origin:8px 21px}.pxi-brand-huggingface .r{transform-box:view-box;transform-origin:16px 21px}.pxi-brand-huggingface .f{transform-box:view-box;transform-origin:12px 20px}.pxi-brand-huggingface path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-huggingface path{fill:#FFD21E}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandHuggingface = forwardRef(function IconBrandHuggingface2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-huggingface", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-huggingface ${className}` : "pxi pxi-brand-huggingface",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M12.02 2.94C7.21 2.94 3.31 6.81 3.31 11.59C3.31 12.52 3.46 13.41 3.73 14.24C3.79 14.06 3.9 13.87 4.08 13.76A.8 .8 0 0 1 4.52 13.64C4.76 13.64 5 13.74 5.22 13.88C5.45 14.02 5.62 14.21 5.81 14.45C6 14.69 6.19 14.96 6.38 15.25V15.23C6.39 14.96 6.47 14.72 6.6 14.51S6.93 14.1 7.23 14.05C7.48 14.01 7.73 14.1 7.89 14.22S8.15 14.48 8.22 14.61C8.35 14.83 8.4 15 8.42 15.06C8.42 15.09 8.96 16.36 9.8 17.18C10.31 17.68 10.64 18.2 10.7 18.77C10.74 19.22 10.62 19.66 10.38 20.08C10.91 20.18 11.46 20.24 12.02 20.24C12.57 20.24 13.1 20.19 13.62 20.09C13.38 19.66 13.26 19.22 13.3 18.77C13.36 18.2 13.69 17.68 14.2 17.18C15.04 16.36 15.57 15.09 15.58 15.06C15.6 15 15.65 14.83 15.78 14.61C15.85 14.48 15.95 14.34 16.11 14.22A.9 .9 0 0 1 16.77 14.05C17.07 14.1 17.27 14.29 17.4 14.51S17.61 14.96 17.62 15.23V15.25C17.81 14.96 18 14.69 18.19 14.45C18.38 14.22 18.55 14.02 18.78 13.88C19 13.74 19.24 13.64 19.48 13.64A.81 .81 0 0 1 19.92 13.76C20.11 13.88 20.23 14.09 20.28 14.28L20.28 14.32A8.58 8.58 0 0 0 20.73 11.59C20.73 6.81 16.83 2.94 12.02 2.94M8.94 7.49A1.25 1.25 0 0 1 9.53 7.63A1.24 1.24 0 0 1 10.05 9.31C9.89 9.59 9.41 9.13 9.13 9.23C8.81 9.34 8.69 9.99 8.37 9.82A1.24 1.24 0 0 1 8.94 7.49M15.18 7.49A1.24 1.24 0 0 1 15.75 9.82C15.43 9.99 15.31 9.34 14.99 9.23C14.71 9.13 14.22 9.59 14.07 9.31A1.24 1.24 0 0 1 14.58 7.63A1.25 1.25 0 0 1 15.18 7.49M6.28 8.78A.8 .8 0 1 1 6.28 10.38A.8 .8 0 0 1 6.28 8.78M17.81 8.78A.8 .8 0 1 1 17.81 10.38A.8 .8 0 0 1 17.81 8.78M9.07 11.55C9.56 11.56 10.71 12.51 12.05 12.52C13.39 12.51 14.54 11.56 15.03 11.55C15.19 11.55 15.28 11.65 15.28 11.93C15.28 12.67 14.93 13.87 13.98 14.6C13.8 13.97 12.82 13.46 12.62 13.5Q12.61 13.5 12.6 13.5L12.57 13.52L12.56 13.53L12.53 13.55Q12.52 13.56 12.5 13.58L12.48 13.61A.83 .83 0 0 0 12.43 13.69L12.42 13.71Q12.38 13.78 12.33 13.87A.83 .83 0 0 1 12.26 13.96A1 1 0 0 1 12.11 14.11Q12.08 14.14 12.05 14.16A1.08 1.08 0 0 1 11.84 13.96A.83 .83 0 0 1 11.78 13.87C11.68 13.71 11.63 13.57 11.5 13.5C11.47 13.49 11.41 13.49 11.33 13.52Q11.25 13.54 11.15 13.59Q11.1 13.61 11.05 13.64L10.94 13.7Q10.88 13.74 10.83 13.78A2.5 2.5 0 0 0 10.71 13.86A2.5 2.5 0 0 0 10.5 14.04A1.67 1.67 0 0 0 10.4 14.14A1.67 1.67 0 0 0 10.31 14.25L10.31 14.25A1.67 1.67 0 0 0 10.23 14.36L10.23 14.36A1 1 0 0 0 10.14 14.53Q10.13 14.56 10.12 14.6C9.17 13.87 8.82 12.66 8.82 11.93C8.82 11.65 8.91 11.55 9.07 11.55" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M9.77 20.18C10.46 19.18 10.41 18.44 9.47 17.52C8.53 16.59 7.98 15.23 7.98 15.23S7.77 14.45 7.3 14.52S6.5 15.77 7.47 16.49C8.45 17.21 7.28 17.7 6.9 17.02C6.53 16.34 5.5 14.61 4.97 14.27S4.06 14.13 4.19 14.81S6.54 17.16 6.32 17.52S5.34 17.09 5.34 17.09S2.95 14.96 2.43 15.51S2.83 16.54 4.13 17.31C5.43 18.09 5.53 18.3 5.35 18.59S2.29 16.5 2.02 17.51C1.75 18.52 4.95 18.81 4.76 19.51C4.56 20.21 2.5 18.19 2.08 18.98C1.65 19.77 4.98 20.69 5.01 20.7C6.09 20.97 8.82 21.55 9.77 20.18" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M14.23 20.18C13.54 19.19 13.59 18.44 14.53 17.52C15.47 16.59 16.02 15.23 16.02 15.23S16.23 14.45 16.7 14.52S17.5 15.77 16.53 16.49C15.55 17.21 16.72 17.7 17.1 17.02C17.47 16.34 18.5 14.61 19.03 14.27S19.94 14.13 19.81 14.81S17.46 17.16 17.68 17.52S18.66 17.1 18.66 17.1S21.05 14.96 21.57 15.51S21.17 16.54 19.87 17.31C18.57 18.09 18.46 18.3 18.65 18.59S21.71 16.5 21.98 17.51C22.25 18.52 19.05 18.81 19.24 19.51C19.44 20.21 21.5 18.19 21.92 18.98C22.35 19.77 19.02 20.69 18.99 20.7C17.91 20.97 15.18 21.55 14.23 20.18" })
        ]
      }
    )
  ] });
});
export {
  IconBrandHuggingface
};

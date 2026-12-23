/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-laravel{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-laravel *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-laravel .w{animation:pxi-brand-laravel-w 1.05s}@keyframes pxi-brand-laravel-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(.7px) scale(1.03,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translateY(-1.6px) rotate(7deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translateY(.5px) rotate(-3deg) scale(1.03,.96);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translateY(-.2px)}90%{transform:none}}}.pxi-brand-laravel .w{transform-box:view-box;transform-origin:11px 22px}.pxi-brand-laravel path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-laravel path{fill:#FF2D20}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandLaravel = forwardRef(function IconBrandLaravel2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-laravel", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-laravel ${className}` : "pxi pxi-brand-laravel",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M21.7 6.53A.33 .33 0 0 1 21.71 6.61V10.9C21.71 11.01 21.65 11.12 21.56 11.17L17.95 13.25V17.36A.32 .32 0 0 1 17.8 17.63L10.28 21.96A.25 .25 0 0 1 10.22 21.98L10.2 21.99A.29 .29 0 0 1 10.04 21.99Q10.03 21.98 10.02 21.98Q9.99 21.97 9.96 21.96L2.44 17.63A.32 .32 0 0 1 2.29 17.36V4.48Q2.29 4.44 2.3 4.4C2.3 4.39 2.31 4.38 2.31 4.37A.33 .33 0 0 1 2.33 4.32C2.33 4.31 2.34 4.3 2.35 4.29L2.38 4.26L2.41 4.23Q2.42 4.22 2.44 4.21H2.44L6.2 2.04A.32 .32 0 0 1 6.52 2.04L10.28 4.21H10.28Q10.29 4.22 10.31 4.23L10.34 4.26C10.35 4.27 10.36 4.28 10.37 4.29C10.38 4.3 10.39 4.31 10.39 4.32Q10.4 4.34 10.41 4.37C10.41 4.38 10.42 4.39 10.42 4.4Q10.43 4.44 10.43 4.48V12.52L13.57 10.72V6.61Q13.57 6.56 13.58 6.52Q13.58 6.51 13.59 6.5L13.61 6.45C13.61 6.44 13.62 6.43 13.63 6.42L13.66 6.38Q13.67 6.37 13.69 6.36Q13.7 6.35 13.72 6.33H13.72L17.48 4.17A.32 .32 0 0 1 17.79 4.17L21.56 6.33C21.57 6.34 21.58 6.35 21.59 6.36L21.62 6.38L21.65 6.42C21.66 6.43 21.66 6.44 21.67 6.45A.25 .25 0 0 1 21.69 6.5Q21.7 6.51 21.7 6.52M21.09 10.72V7.15L19.77 7.91L17.95 8.95V12.52ZM17.33 17.18V13.6L15.54 14.62L10.43 17.54V21.14ZM2.91 5.02V17.18L9.8 21.14V17.54L6.2 15.5L6.2 15.5H6.2L6.17 15.47L6.14 15.45L6.14 15.45Q6.12 15.44 6.11 15.42Q6.1 15.4 6.09 15.39H6.09L6.07 15.35C6.06 15.33 6.06 15.33 6.05 15.31L6.05 15.26Q6.04 15.25 6.04 15.23V6.82L4.23 5.78ZM6.36 2.67L3.23 4.48L6.36 6.28L9.49 4.48ZM7.99 13.93L9.81 12.88V5.02L8.49 5.78L6.67 6.82V14.69ZM17.64 4.8L14.51 6.61L17.64 8.41L20.77 6.61ZM17.33 8.95L15.51 7.91L14.19 7.15V10.72L16.01 11.77L17.33 12.52ZM10.12 17L14.71 14.37L17.01 13.06L13.88 11.26L10.28 13.34L6.99 15.23Z" })
      }
    )
  ] });
});
export {
  IconBrandLaravel
};

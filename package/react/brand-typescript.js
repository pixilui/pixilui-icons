/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-typescript{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-typescript *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-typescript .w{animation:pxi-brand-typescript-w .9s}@keyframes pxi-brand-typescript-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(-2.4px) rotate(-7deg)}32%{transform:translateY(-2.4px) rotate(-7deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translateY(.5px) scale(1.05,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:rotate(1deg)}84%{transform:none}}}.pxi-brand-typescript .w{transform-box:view-box;transform-origin:12px 22px}.pxi-brand-typescript path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-typescript path{fill:#3178C6}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandTypescript = forwardRef(function IconBrandTypescript2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-typescript", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-typescript ${className}` : "pxi pxi-brand-typescript",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M2.94 2C2.42 2 2 2.42 2 2.94V21.06C2 21.58 2.42 22 2.94 22H21.06C21.58 22 22 21.58 22 21.06V2.94C22 2.42 21.58 2 21.06 2ZM17.41 10.12Q18.17 10.12 18.76 10.22A5.33 5.33 0 0 1 19.85 10.5V12.55A3.33 3.33 0 0 0 19.32 12.25A4.17 4.17 0 0 0 18.72 12.03A4.58 4.58 0 0 0 17.53 11.87Q17.15 11.87 16.85 11.94A1.75 1.75 0 0 0 16.33 12.14Q16.12 12.27 16 12.45A.75 .75 0 0 0 15.88 12.86Q15.88 13.1 16.01 13.3Q16.14 13.49 16.38 13.67C16.62 13.84 16.73 13.9 16.96 14.01Q17.3 14.18 17.73 14.36Q18.32 14.6 18.79 14.88Q19.26 15.16 19.59 15.51Q19.93 15.86 20.1 16.31Q20.28 16.75 20.28 17.35Q20.28 18.17 19.97 18.73A2.5 2.5 0 0 1 19.13 19.63A3.67 3.67 0 0 1 17.89 20.13Q17.18 20.28 16.4 20.28A8.33 8.33 0 0 1 14.86 20.14A4.58 4.58 0 0 1 13.6 19.73V17.54A4.19 4.19 0 0 0 16.3 18.54Q16.72 18.54 17.03 18.47Q17.34 18.39 17.55 18.26Q17.75 18.12 17.86 17.94A.85 .85 0 0 0 17.8 17.03A1.75 1.75 0 0 0 17.35 16.62A4.67 4.67 0 0 0 16.68 16.25A23.33 23.33 0 0 0 15.84 15.88Q14.69 15.41 14.13 14.71T13.56 13.04Q13.56 12.28 13.87 11.72Q14.18 11.17 14.71 10.82A3.75 3.75 0 0 1 15.93 10.29A6.25 6.25 0 0 1 17.41 10.13M4.81 10.28H12.78V12.09H9.92V20.13H7.66V12.09H4.81Z" })
      }
    )
  ] });
});
export {
  IconBrandTypescript
};

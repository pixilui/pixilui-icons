/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-github-actions{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-github-actions *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-github-actions .p{animation:pxi-brand-github-actions-p 1.1s}@keyframes pxi-brand-github-actions-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:scale(1.3)}50%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-github-actions .a{animation:pxi-brand-github-actions-a .6s calc(var(--i)*150ms)}@keyframes pxi-brand-github-actions-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:scale(.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1.3)}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-github-actions .f{animation:pxi-brand-github-actions-f 1.1s}@keyframes pxi-brand-github-actions-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(-.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateX(.5px)}60%{transform:none}}}.pxi-brand-github-actions path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-github-actions path{fill:#2088FF}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandGithubActions = forwardRef(function IconBrandGithubActions2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-github-actions", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-github-actions ${className}` : "pxi pxi-brand-github-actions",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "1" }, d: "M11.15 13.53A.42 .42 0 0 1 10.86 13.41L10.24 12.79A.42 .42 0 1 1 10.83 12.2L11.15 12.53L12.14 11.54A.42 .42 0 0 1 12.73 12.13L11.45 13.41A.42 .42 0 0 1 11.15 13.53M12 19.08A.42 .42 0 1 0 12.83 19.08A.42 .42 0 0 0 12 19.08" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "2" }, d: "M18.95 13.41L20.23 12.13A.42 .42 0 0 0 19.64 11.54L18.65 12.53L18.33 12.2A.42 .42 0 1 0 17.74 12.79L18.36 13.41A.41 .41 0 0 0 18.95 13.41M10.33 19.08A.42 .42 0 1 0 11.17 19.08A.42 .42 0 0 0 10.33 19.08" }),
          /* @__PURE__ */ jsx("path", { className: "p", d: "M5.77 8.21L7.9 6.89A.83 .83 0 0 0 7.91 5.47L5.78 4.13A.83 .83 0 0 0 4.5 4.84V7.5A.83 .83 0 0 0 5.77 8.21M7.46 6.18L5.33 7.5V4.84Z" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M22 12.42C22 14.03 20.69 15.33 19.08 15.33A2.92 2.92 0 0 1 16.2 12.83H14.47A2.92 2.92 0 0 1 11.58 15.33A2.92 2.92 0 0 1 8.7 12.83H8.23C7.42 12.83 6.69 12.5 6.17 11.96V16.17C6.17 17.55 7.29 18.67 8.67 18.67H8.7C8.9 17.26 10.12 16.17 11.58 16.17C13.19 16.17 14.5 17.48 14.5 19.08S13.19 22 11.58 22A2.92 2.92 0 0 1 8.7 19.5H8.67C6.83 19.5 5.33 18 5.33 16.17V10.25A4.17 4.17 0 0 1 2 6.17C2 3.87 3.87 2 6.17 2S10.33 3.87 10.33 6.17A4.17 4.17 0 0 1 6.21 10.33A2.07 2.07 0 0 0 8.23 12H8.7C8.9 10.59 10.12 9.5 11.58 9.5A2.92 2.92 0 0 1 14.47 12H16.2A2.92 2.92 0 0 1 19.08 9.5C20.69 9.5 22 10.81 22 12.42M9.5 19.08C9.5 20.23 10.44 21.17 11.58 21.17S13.67 20.23 13.67 19.08S12.73 17 11.58 17S9.5 17.94 9.5 19.08M6.17 9.5C8 9.5 9.5 8 9.5 6.17S8.01 2.83 6.17 2.83S2.83 4.33 2.83 6.17S4.33 9.5 6.17 9.5M13.67 12.42C13.67 11.27 12.73 10.33 11.58 10.33S9.5 11.27 9.5 12.42S10.44 14.5 11.58 14.5S13.67 13.57 13.67 12.42M21.17 12.42C21.17 11.27 20.23 10.33 19.08 10.33S17 11.27 17 12.42S17.94 14.5 19.08 14.5S21.17 13.57 21.17 12.42" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "3" }, d: "M22 19.08C22 20.69 20.69 22 19.08 22A2.92 2.92 0 0 1 16.2 19.5L16.18 19.5L15.76 19.52H15.75A.42 .42 0 0 1 15.73 18.68L16.16 18.67C16.17 18.67 16.18 18.68 16.2 18.68A2.92 2.92 0 0 1 19.08 16.17C20.69 16.17 22 17.48 22 19.08M21.17 19.08C21.17 17.94 20.23 17 19.08 17S17 17.94 17 19.08S17.94 21.17 19.08 21.17S21.17 20.23 21.17 19.08" })
        ]
      }
    )
  ] });
});
export {
  IconBrandGithubActions
};

/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-prettier{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-prettier *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-prettier .a{animation:pxi-brand-prettier-a 1s}@keyframes pxi-brand-prettier-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(-2.4px)}36%{transform:translateX(-2.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(.5px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-prettier .b{animation:pxi-brand-prettier-b 1s}@keyframes pxi-brand-prettier-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(2.6px)}40%{transform:translateX(2.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateX(-.5px)}86%{transform:none}}}.pxi-brand-prettier path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-prettier path{fill:#F7B93E}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandPrettier = forwardRef(function IconBrandPrettier2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-prettier", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-prettier ${className}` : "pxi pxi-brand-prettier",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M9.14 21.52A.47 .47 0 0 1 8.67 22H3.91A.48 .48 0 0 1 3.91 21.05H8.67C8.93 21.05 9.14 21.26 9.14 21.52M8.67 17.24H3.91A.48 .48 0 0 0 3.91 18.19H8.67A.48 .48 0 0 0 8.67 17.24M18.19 13.43H15.33A.48 .48 0 0 0 15.33 14.38H18.19A.48 .48 0 0 0 18.19 13.43M9.62 14.38H13.43A.48 .48 0 0 0 13.43 13.43H9.62A.48 .48 0 0 0 9.62 14.38M3.91 14.38H7.71A.48 .48 0 0 0 7.71 13.43H3.91A.48 .48 0 0 0 3.91 14.38M20.1 9.62H15.33A.48 .48 0 0 0 15.33 10.57H20.09A.48 .48 0 0 0 20.09 9.62M3.91 10.57H8.67A.48 .48 0 0 0 8.67 9.62H3.91A.48 .48 0 0 0 3.91 10.57M14.86 8.19A.47 .47 0 0 0 15.33 8.67H20.09A.48 .48 0 0 0 20.09 7.71H15.33A.47 .47 0 0 0 14.86 8.19M17.71 6.29C17.71 6.55 17.93 6.76 18.19 6.76H19.14A.48 .48 0 0 0 19.14 5.81H18.19A.47 .47 0 0 0 17.72 6.29ZM16.76 6.29A.47 .47 0 0 0 16.29 5.81H12.48A.48 .48 0 0 0 12.48 6.76H16.29A.47 .47 0 0 0 16.76 6.29ZM3.91 2.95H15.33A.48 .48 0 0 0 15.33 2H3.91A.48 .48 0 0 0 3.91 2.95" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M8.67 19.14H7.71A.48 .48 0 0 0 7.71 20.09H8.67A.48 .48 0 0 0 8.67 19.14M3.9 20.09H5.81A.48 .48 0 0 0 5.81 19.14H3.91A.48 .48 0 0 0 3.91 20.09M15.33 15.33H6.76A.48 .48 0 0 0 6.76 16.29H15.33A.48 .48 0 0 0 15.33 15.33M3.91 16.29H4.86A.48 .48 0 0 0 4.86 15.33H3.91A.48 .48 0 0 0 3.91 16.29M19.14 11.53H11.53A.48 .48 0 0 0 11.53 12.48H19.14A.48 .48 0 0 0 19.14 11.53ZM10.1 12A.47 .47 0 0 0 9.62 11.52H6.76A.48 .48 0 0 0 6.76 12.48H9.62A.47 .47 0 0 0 10.1 12M3.91 12.48H4.86A.48 .48 0 0 0 4.86 11.52H3.91A.48 .48 0 0 0 3.91 12.48M7.71 7.71A.48 .48 0 0 0 7.71 8.67H8.67A.48 .48 0 0 0 8.67 7.71ZM3.91 8.67H5.81A.48 .48 0 0 0 5.81 7.71H3.91A.48 .48 0 0 0 3.91 8.67M3.91 6.76H10.57A.48 .48 0 0 0 10.57 5.81H3.91A.48 .48 0 0 0 3.91 6.76M8.19 4.38C8.19 4.64 8.4 4.86 8.67 4.86H18.19A.48 .48 0 0 0 18.19 3.9H8.67A.47 .47 0 0 0 8.19 4.38M3.91 4.86H6.76A.48 .48 0 0 0 6.76 3.9H3.91A.48 .48 0 0 0 3.91 4.86" })
        ]
      }
    )
  ] });
});
export {
  IconBrandPrettier
};

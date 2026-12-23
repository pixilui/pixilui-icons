/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-python{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-python *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-python .a{animation:pxi-brand-python-a 1.15s}@keyframes pxi-brand-python-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(-1.8px,-.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translate(.9px,.3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-python .b{animation:pxi-brand-python-b 1.15s}@keyframes pxi-brand-python-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(1.8px,.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translate(-.9px,-.3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}.pxi-brand-python path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-python path{fill:var(--c)}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandPython = forwardRef(function IconBrandPython2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-python", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-python ${className}` : "pxi pxi-brand-python",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--c": "#3776AB" }, d: "M11.88 2C11.07 2 10.29 2.07 9.6 2.19C7.58 2.55 7.22 3.3 7.22 4.68V6.49H11.99V7.1H5.43C4.04 7.1 2.82 7.93 2.44 9.52C2.01 11.34 1.99 12.47 2.44 14.37C2.78 15.78 3.59 16.79 4.98 16.79H6.62V14.61C6.62 13.03 7.98 11.64 9.6 11.64H14.37C15.69 11.64 16.75 10.55 16.75 9.22V4.68C16.75 3.38 15.66 2.41 14.37 2.19A15 15 0 0 0 11.88 2M9.3 3.46C9.79 3.46 10.2 3.87 10.2 4.38C10.2 4.88 9.79 5.28 9.3 5.28A.9 .9 0 0 1 8.41 4.38C8.41 3.87 8.81 3.46 9.3 3.46" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--c": "#FFD43B" }, d: "M17.35 7.1V9.22C17.35 10.86 15.96 12.24 14.37 12.24H9.6C8.3 12.24 7.22 13.36 7.22 14.67V19.21C7.22 20.5 8.34 21.26 9.6 21.64C11.11 22.08 12.56 22.16 14.37 21.64C15.57 21.29 16.75 20.59 16.75 19.21V17.39H11.99V16.79H19.14C20.53 16.79 21.04 15.82 21.52 14.37C22.02 12.87 22 11.44 21.52 9.52C21.18 8.14 20.53 7.1 19.14 7.1ZM14.67 18.61A.9 .9 0 0 1 15.56 19.51C15.56 20.02 15.16 20.42 14.67 20.42C14.18 20.42 13.77 20.02 13.77 19.51C13.77 19.01 14.18 18.61 14.67 18.61" })
        ]
      }
    )
  ] });
});
export {
  IconBrandPython
};

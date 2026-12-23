/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-webpack{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-webpack *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-webpack .a{animation:pxi-brand-webpack-a 1.05s}@keyframes pxi-brand-webpack-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translate(1.2px,1px)}36%{transform:translate(1.2px,1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translate(-.4px,-.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-webpack .b{animation:pxi-brand-webpack-b 1.05s}@keyframes pxi-brand-webpack-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateX(1.6px)}36%{transform:translateX(1.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translateX(-.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-webpack .c{animation:pxi-brand-webpack-c 1.05s}@keyframes pxi-brand-webpack-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translate(-1.2px,1px)}36%{transform:translate(-1.2px,1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translate(.4px,-.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-webpack .d{animation:pxi-brand-webpack-d 1.05s}@keyframes pxi-brand-webpack-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateX(-1.6px)}36%{transform:translateX(-1.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translateX(.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-webpack .e{animation:pxi-brand-webpack-e 1.05s}@keyframes pxi-brand-webpack-e{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translate(-1.2px,-1px)}36%{transform:translate(-1.2px,-1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translate(.4px,.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-webpack .f{animation:pxi-brand-webpack-f 1.05s}@keyframes pxi-brand-webpack-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translate(1.2px,-1px)}36%{transform:translate(1.2px,-1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translate(-.4px,.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:none}}}.pxi-brand-webpack path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-webpack path{fill:#8DD6F9}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandWebpack = forwardRef(function IconBrandWebpack2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-webpack", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-webpack ${className}` : "pxi pxi-brand-webpack",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M11.64 17.62L6.64 14.88V9.45L11.64 12.33ZM12.36 17.62L17.36 14.88V9.45L12.36 12.33ZM6.98 8.82L12 6.07L17.03 8.82L12 11.71Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M20.5 17.41L12.36 22V18.43L17.43 15.65Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M21.06 16.91V7.32L18.08 9.04V15.2Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M3.5 17.41L11.64 22V18.43L6.57 15.65Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M2.94 16.91V7.32L5.92 9.04V15.2Z" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M3.29 6.7L11.64 2V5.45L6.29 8.38L6.25 8.41Z" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M20.71 6.7L12.36 2V5.45L17.71 8.38L17.75 8.41Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandWebpack
};

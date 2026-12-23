/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-apple{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-apple *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-apple .l{animation:pxi-brand-apple-l 1.05s}@keyframes pxi-brand-apple-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-28deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:rotate(20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-apple .b{animation:pxi-brand-apple-b 1.05s}@keyframes pxi-brand-apple-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.03,.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:scale(.98,1.02);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:none}}}.pxi-brand-apple .l{transform-box:view-box;transform-origin:12.2px 6.6px}.pxi-brand-apple .b{transform-box:view-box;transform-origin:12px 22px}.pxi-brand-apple path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandApple = forwardRef(function IconBrandApple2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-apple", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-apple ${className}` : "pxi pxi-brand-apple",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12.13 7.75C11.34 7.75 10.11 6.85 8.83 6.88C7.13 6.9 5.57 7.87 4.69 9.39C2.93 12.45 4.24 16.98 5.96 19.47C6.8 20.68 7.8 22.04 9.12 22C10.38 21.95 10.86 21.18 12.4 21.18C13.92 21.18 14.36 22 15.7 21.97C17.06 21.95 17.93 20.73 18.76 19.51C19.72 18.1 20.12 16.74 20.15 16.66C20.11 16.65 17.49 15.65 17.46 12.62C17.44 10.08 19.53 8.87 19.63 8.82C18.44 7.08 16.61 6.88 15.97 6.84C14.3 6.71 12.91 7.75 12.13 7.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M14.94 5.19C15.64 4.35 16.11 3.17 15.98 2C14.97 2.04 13.76 2.67 13.04 3.52C12.39 4.26 11.82 5.46 11.97 6.61C13.09 6.7 14.24 6.04 14.94 5.19" })
        ]
      }
    )
  ] });
});
export {
  IconBrandApple
};

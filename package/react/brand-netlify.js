/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-netlify{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-netlify *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-netlify .r{animation:pxi-brand-netlify-r .95s}@keyframes pxi-brand-netlify-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateX(-1.6px) scale(.9)}32%{transform:translateX(-1.6px) scale(.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateX(1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-netlify .b{animation:pxi-brand-netlify-b .95s}@keyframes pxi-brand-netlify-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(-1.6px) scale(.9)}34%{transform:translateY(-1.6px) scale(.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-netlify .t{animation:pxi-brand-netlify-t .95s}@keyframes pxi-brand-netlify-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(1.6px) scale(.9)}34%{transform:translateY(1.6px) scale(.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(-1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-netlify .l{animation:pxi-brand-netlify-l .95s}@keyframes pxi-brand-netlify-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateX(1.6px) scale(.9)}38%{transform:translateX(1.6px) scale(.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(-1.2px) rotate(90deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-brand-netlify path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-netlify path{fill:#00C7B7}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandNetlify = forwardRef(function IconBrandNetlify2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-netlify", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-netlify ${className}` : "pxi pxi-brand-netlify",
        children: [
          /* @__PURE__ */ jsx("path", { className: "r", d: "M10.16 12.34L18.74 14.95C19.03 15.03 19.21 14.99 19.39 14.81L21.84 12.38A.51 .51 0 0 0 21.84 11.62L19.39 9.19C19.21 9.02 19.03 8.97 18.74 9.06L10.16 11.67C9.8 11.78 9.8 12.22 10.16 12.34" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M8.62 13.5L8.6 18.13C8.6 18.6 8.69 18.85 8.91 19.07L11.65 21.83C11.88 22.06 12.14 22.06 12.35 21.83L14.71 19.47C14.93 19.25 14.93 19 14.71 18.78L9.2 13.27C8.96 13.03 8.62 13.16 8.62 13.5" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M8.62 10.51C8.6 10.84 8.96 10.98 9.2 10.73L14.71 5.23C14.93 5 14.93 4.74 14.71 4.53L12.35 2.15C12.15 1.95 11.88 1.95 11.65 2.15L8.91 4.91C8.69 5.14 8.6 5.32 8.6 5.61Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M5.21 14.7C4.99 14.92 4.74 14.92 4.52 14.7L2.16 12.34C1.94 12.14 1.94 11.87 2.16 11.65L4.52 9.28C4.74 9.06 4.99 9.06 5.21 9.28L7.58 11.65C7.8 11.87 7.8 12.14 7.58 12.34Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandNetlify
};

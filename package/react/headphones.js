/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-headphones{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-headphones *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-headphones .l{animation:pxi-headphones-l .85s}@keyframes pxi-headphones-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(-.8px) scale(.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateX(1.1px) scale(1.08)}46%{transform:translateX(-.6px) scale(.96);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(.8px) scale(1.06)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-headphones .r{animation:pxi-headphones-r .85s}@keyframes pxi-headphones-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(.8px) scale(.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateX(-1.1px) scale(1.08)}46%{transform:translateX(.6px) scale(.96);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(-.8px) scale(1.06)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-headphones .b{animation:pxi-headphones-b .85s}@keyframes pxi-headphones-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(1.06,.97);animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:scale(.96,1.04)}46%{transform:scale(1.04,.98);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(.97,1.03)}82%{transform:none}}}.pxi-headphones .b{transform-box:view-box;transform-origin:12px 14px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHeadphones = forwardRef(function IconHeadphones2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-headphones", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-headphones ${className}` : "pxi pxi-headphones",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M4 14V11.75A8 8 0 0 1 20 11.75V14" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M2.75 15.45A2.2 2.2 0 0 1 4.95 13.25L5.55 13.25A2.2 2.2 0 0 1 7.75 15.45L7.75 18.8A2.2 2.2 0 0 1 5.55 21L4.95 21A2.2 2.2 0 0 1 2.75 18.8Z" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M16.25 15.45A2.2 2.2 0 0 1 18.45 13.25L19.05 13.25A2.2 2.2 0 0 1 21.25 15.45L21.25 18.8A2.2 2.2 0 0 1 19.05 21L18.45 21A2.2 2.2 0 0 1 16.25 18.8Z" })
        ]
      }
    )
  ] });
});
export {
  IconHeadphones
};

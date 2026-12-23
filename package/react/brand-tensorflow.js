/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-tensorflow{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-tensorflow *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-tensorflow .a{animation:pxi-brand-tensorflow-a 1s}@keyframes pxi-brand-tensorflow-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translate(-1.2px,1.2px)}34%{transform:translate(-1.2px,1.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateX(.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-tensorflow .b{animation:pxi-brand-tensorflow-b 1s}@keyframes pxi-brand-tensorflow-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translate(1.2px,-1.2px)}34%{transform:translate(1.2px,-1.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateX(-.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:none}}}.pxi-brand-tensorflow path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-tensorflow path{fill:#FF6F00}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandTensorflow = forwardRef(function IconBrandTensorflow2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-tensorflow", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-tensorflow ${className}` : "pxi pxi-brand-tensorflow",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3.08 6.88L11.62 2V22L8.2 20.02V8.34L3.06 11.31L3.08 6.88Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M20.94 11.31L20.92 6.88L12.38 2V22L15.8 20.02V14.39L18.37 15.88L18.36 12.03L15.8 10.57V8.34Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandTensorflow
};

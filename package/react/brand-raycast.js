/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-raycast{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-raycast *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-raycast .a{animation:pxi-brand-raycast-a .95s}@keyframes pxi-brand-raycast-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(1px,-1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translate(-1.8px,1.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translate(.3px,-.3px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-raycast .b{animation:pxi-brand-raycast-b .95s}@keyframes pxi-brand-raycast-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(-.6px,.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translate(1px,-1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:none}}}.pxi-brand-raycast path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-raycast path{fill:#FF6363}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandRaycast = forwardRef(function IconBrandRaycast2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-raycast", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-raycast ${className}` : "pxi pxi-brand-raycast",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M7 14.91V17L2 11.99L3.05 10.95ZM9.09 17H7L12.01 22L13.05 20.96ZM7.53 6.48L6.48 7.52L7.6 8.64L8.64 7.6ZM16.4 15.36L15.37 16.4L16.48 17.52L17.53 16.48ZM5.29 8.72L4.24 9.76L7 12.52V10.43ZM13.57 17H11.48L14.24 19.76L15.28 18.71Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M20.96 13.04L22 12L12 2L10.96 3.04L14.91 7H12.52L9.76 4.24L8.72 5.29L10.44 7H9.24V14.76H17V13.57L18.72 15.29L19.76 14.24L17 11.47V9.09Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandRaycast
};

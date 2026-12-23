/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-android{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-android *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-android .w{animation:pxi-brand-android-w 1.05s}@keyframes pxi-brand-android-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(3.4px) scale(1.03,.86)}32%{transform:translateY(3.4px) scale(1.03,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(-1px) scale(.98,1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:translateY(.2px)}92%{transform:none}}}.pxi-brand-android .w{transform-box:view-box;transform-origin:12px 19px}.pxi-brand-android path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-android path{fill:#3DDC84}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandAndroid = forwardRef(function IconBrandAndroid2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-android", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-android ${className}` : "pxi pxi-brand-android",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M17.37 6.63Q16.52 8.09 15.68 9.55Q15.63 9.53 15.58 9.51A10.08 10.08 0 0 0 8.35 9.54C8.28 9.41 6.89 7.02 6.67 6.63A.83 .83 0 0 0 6.55 6.47A.92 .92 0 0 0 5.08 7.56C6.7 10.37 5 7.38 6.7 10.36C6.71 10.38 6.29 10.58 5.54 11.2C4.42 12.15 2.38 14.31 2 17.82H22A9.75 9.75 0 0 0 21.38 15.27A10.08 10.08 0 0 0 19.1 11.78A10 10 0 0 0 17.32 10.38C17.87 9.44 18.41 8.5 18.96 7.56A.93 .93 0 0 0 18.95 6.62A.92 .92 0 0 0 18.24 6.18C17.81 6.13 17.46 6.44 17.37 6.63M17.33 13.68C17.66 14.18 17.6 14.79 17.2 15.06C16.8 15.32 16.21 15.14 15.88 14.65S15.61 13.54 16.01 13.27C16.41 13.01 17 13.18 17.33 13.68M8.01 13.27C8.41 13.54 8.46 14.16 8.14 14.65C7.81 15.14 7.22 15.33 6.82 15.06C6.42 14.79 6.36 14.18 6.69 13.69C7.02 13.18 7.61 13.01 8.01 13.27" })
      }
    )
  ] });
});
export {
  IconBrandAndroid
};

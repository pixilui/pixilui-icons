/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-expo{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-expo *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-expo .w{animation:pxi-brand-expo-w .95s}@keyframes pxi-brand-expo-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.08,.82);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateY(-2.4px) scale(.96,1.06);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:scale(1.08,.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:scale(.98,1.03)}92%{transform:none}}}.pxi-brand-expo .w{transform-box:view-box;transform-origin:12px 21px}.pxi-brand-expo path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandExpo = forwardRef(function IconBrandExpo2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-expo", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-expo ${className}` : "pxi pxi-brand-expo",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M2 18.74C2.04 19.18 2.19 19.62 2.6 20.22C3.08 20.93 3.91 21.31 4.52 20.69C4.93 20.27 9.35 12.54 11.48 9.62A.63 .63 0 0 1 12.52 9.62C14.65 12.54 19.07 20.27 19.47 20.69C20.08 21.31 20.91 20.93 21.39 20.22C21.87 19.52 22 19.04 22 18.51C22 18.16 15.12 5.35 14.42 4.28C13.76 3.26 13.55 3.03 12.43 3H11.57C10.44 3.03 10.23 3.26 9.57 4.28C8.89 5.33 2.27 17.63 2 18.48Z" })
      }
    )
  ] });
});
export {
  IconBrandExpo
};

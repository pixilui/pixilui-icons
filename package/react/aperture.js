/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-aperture{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-aperture *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-aperture .b{animation:pxi-aperture-b .95s}@keyframes pxi-aperture-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:rotate(-60deg) scale(.42);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(-60deg) scale(.42);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(10deg) scale(1.02);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-aperture .r{animation:pxi-aperture-r .95s}@keyframes pxi-aperture-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scale(.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:scale(.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:scale(1.04)}88%{transform:none}}}.pxi-aperture .b{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAperture = forwardRef(function IconAperture2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-aperture", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-aperture ${className}` : "pxi pxi-aperture",
        children: [
          /* @__PURE__ */ jsx("path", { className: "r", d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z" }),
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M8.2 9.8L13.8 2.95" }),
            /* @__PURE__ */ jsx("path", { d: "M12.01 7.61L20.74 9.03" }),
            /* @__PURE__ */ jsx("path", { d: "M15.81 9.81L18.94 18.08" }),
            /* @__PURE__ */ jsx("path", { d: "M15.8 14.2L10.2 21.05" }),
            /* @__PURE__ */ jsx("path", { d: "M11.99 16.39L3.26 14.97" }),
            /* @__PURE__ */ jsx("path", { d: "M8.19 14.19L5.06 5.92" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconAperture
};

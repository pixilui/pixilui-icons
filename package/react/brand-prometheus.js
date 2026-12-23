/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-prometheus{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-prometheus *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-prometheus .w{animation:pxi-brand-prometheus-w 1s}@keyframes pxi-brand-prometheus-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(.88);animation-timing-function:ease-in-out}28%{transform:rotate(-6deg) scale(1.04,1.07);animation-timing-function:ease-in-out}40%{transform:rotate(6deg) scale(.96,.97);animation-timing-function:ease-in-out}52%{transform:rotate(-4deg) scale(1.05);animation-timing-function:ease-in-out}66%{transform:rotate(2deg);animation-timing-function:ease-in-out}82%{transform:none}}}.pxi-brand-prometheus .w{transform-box:view-box;transform-origin:12px 21px}.pxi-brand-prometheus path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-prometheus path{fill:#E6522C}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandPrometheus = forwardRef(function IconBrandPrometheus2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-prometheus", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-prometheus ${className}` : "pxi pxi-brand-prometheus",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22S22 17.52 22 12C22 6.48 17.52 2 12 2M12 20.72C10.43 20.72 9.16 19.67 9.16 18.37H14.85C14.85 19.67 13.57 20.72 12 20.72ZM16.7 17.6H7.3V15.89H16.7ZM16.67 15.01H7.33Q7.28 14.96 7.23 14.91C6.27 13.74 6.04 13.13 5.83 12.51C5.82 12.49 6.99 12.75 7.82 12.93C7.82 12.93 8.25 13.03 8.87 13.15C8.27 12.44 7.92 11.55 7.92 10.64C7.92 8.63 9.45 6.88 8.9 5.46C9.44 5.51 10.02 6.6 10.06 8.32C10.63 7.52 10.87 6.07 10.87 5.19C10.87 4.27 11.48 3.2 12.08 3.16C11.54 4.05 12.22 4.82 12.83 6.71C13.05 7.42 13.02 8.62 13.2 9.38C13.26 7.8 13.53 5.5 14.53 4.71C14.09 5.71 14.59 6.96 14.94 7.56C15.5 8.53 15.84 9.27 15.84 10.66A3.87 3.87 0 0 1 14.91 13.15C15.57 13.03 16.03 12.92 16.03 12.92L18.17 12.5S17.86 13.78 16.67 15.01Z" })
      }
    )
  ] });
});
export {
  IconBrandPrometheus
};

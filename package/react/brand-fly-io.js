/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-fly-io{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-fly-io *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-fly-io .w{animation:pxi-brand-fly-io-w 1.3s}@keyframes pxi-brand-fly-io-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(1px) rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translateY(-1.6px) rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:translateY(-.4px) rotate(-2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}96%{transform:none}}}.pxi-brand-fly-io .w{transform-box:view-box;transform-origin:12px 4px}.pxi-brand-fly-io path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandFlyIo = forwardRef(function IconBrandFlyIo2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-fly-io", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-fly-io ${className}` : "pxi pxi-brand-fly-io",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M11.99 2C9.95 1.99 7.82 2.77 6.54 4.41C5.56 5.67 5.15 7.31 5.3 8.88C5.54 10.64 6.53 12.18 7.53 13.6A34.58 34.58 0 0 0 11.04 17.63C10.15 18.32 9.42 19.54 9.91 20.67C10.59 22.6 13.8 22.38 14.18 20.36C14.5 19.28 13.6 18.25 12.99 17.6C14.98 15.57 16.91 13.4 18.13 10.81C18.62 9.71 18.88 8.48 18.64 7.28C18.41 5.33 17.12 3.55 15.33 2.73C14.3 2.22 13.14 2.01 11.99 2M11.79 3.31V16.26C10.23 13.24 8.44 9.72 9.28 6.22C9.57 4.94 10.32 3.47 11.79 3.31M13.46 3.35C14.73 3.65 15.98 4.26 16.71 5.41C17.79 7.02 17.81 9.21 16.79 10.85C15.74 12.84 14.24 14.57 12.7 16.19C13.92 13.72 15.26 11.11 15.35 8.28C15.31 6.54 14.98 4.43 13.46 3.35M11.98 18.75C12.68 19.04 13.31 20.41 12.1 20.56C11.55 20.69 10.96 20.06 11.27 19.55C11.45 19.25 11.68 18.94 11.98 18.75" })
      }
    )
  ] });
});
export {
  IconBrandFlyIo
};

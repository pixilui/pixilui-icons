/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-cloudflare{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-cloudflare *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-cloudflare .a{animation:pxi-brand-cloudflare-a 1.25s}@keyframes pxi-brand-cloudflare-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateX(-1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:translateX(.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-cloudflare .b{animation:pxi-brand-cloudflare-b 1.25s}@keyframes pxi-brand-cloudflare-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translate(1.8px,-1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:translate(-.7px,.3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-brand-cloudflare path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-cloudflare path{fill:var(--c)}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandCloudflare = forwardRef(function IconBrandCloudflare2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-cloudflare", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-cloudflare ${className}` : "pxi pxi-brand-cloudflare",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--c": "#F38020" }, d: "M15.76 16.04C15.88 15.61 15.83 15.23 15.63 14.94C15.44 14.68 15.12 14.52 14.74 14.51L7.53 14.41A.13 .13 0 0 1 7.42 14.35A.17 .17 0 0 1 7.4 14.22A.2 .2 0 0 1 7.57 14.09L14.85 14C15.71 13.96 16.65 13.26 16.98 12.41L17.39 11.32A.23 .23 0 0 0 17.4 11.18A4.74 4.74 0 0 0 8.29 10.7A2.15 2.15 0 0 0 6.79 10.28A2.13 2.13 0 0 0 4.94 12.93A3.03 3.03 0 0 0 2 15.96Q2 16.18 2.03 16.4A.14 .14 0 0 0 2.17 16.52H15.49A.18 .18 0 0 0 15.66 16.39Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--c": "#FAAE40" }, d: "M18.06 11.4C17.99 11.4 17.92 11.4 17.86 11.41C17.81 11.41 17.77 11.44 17.75 11.49L17.47 12.47C17.35 12.89 17.39 13.28 17.6 13.57C17.79 13.83 18.1 13.98 18.48 14L20.02 14.09C20.07 14.09 20.11 14.12 20.13 14.15A.17 .17 0 0 1 20.15 14.28A.2 .2 0 0 1 19.98 14.41L18.38 14.51C17.51 14.55 16.58 15.25 16.25 16.1L16.13 16.4C16.11 16.46 16.15 16.52 16.22 16.52H21.71A.14 .14 0 0 0 21.85 16.41A4.17 4.17 0 0 0 22 15.35A3.95 3.95 0 0 0 18.06 11.41" })
        ]
      }
    )
  ] });
});
export {
  IconBrandCloudflare
};

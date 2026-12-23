/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-youtube{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-youtube *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-youtube .w{animation:pxi-brand-youtube-w .9s}@keyframes pxi-brand-youtube-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(.84)}28%{transform:scale(.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:scale(.98)}88%{transform:none}}}.pxi-brand-youtube .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-youtube path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-youtube path{fill:#FF0000}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandYoutube = forwardRef(function IconBrandYoutube2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-youtube", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-youtube ${className}` : "pxi pxi-brand-youtube",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M21.58 7.16A2.52 2.52 0 0 0 19.81 5.38C18.25 4.95 12 4.95 12 4.95S5.75 4.95 4.19 5.38A2.52 2.52 0 0 0 2.42 7.16C2 8.73 2 12 2 12S2 15.28 2.42 16.84A2.52 2.52 0 0 0 4.19 18.62C5.75 19.05 12 19.05 12 19.05S18.25 19.05 19.81 18.62A2.52 2.52 0 0 0 21.58 16.84C22 15.28 22 12 22 12S22 8.73 21.58 7.16M9.95 14.97V9.03L15.18 12Z" })
      }
    )
  ] });
});
export {
  IconBrandYoutube
};

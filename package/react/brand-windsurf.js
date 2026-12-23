/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-windsurf{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-windsurf *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-windsurf .w{animation:pxi-brand-windsurf-w 1.15s}@keyframes pxi-brand-windsurf-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(.6px) skewX(16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:translateY(-.8px) skewX(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:translateY(.4px) skewX(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:skewX(-3deg)}96%{transform:none}}}.pxi-brand-windsurf .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-windsurf path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandWindsurf = forwardRef(function IconBrandWindsurf2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-windsurf", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-windsurf ${className}` : "pxi pxi-brand-windsurf",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M21.62 6.22A1.81 1.81 0 0 0 19.81 8.04V12.09A1.48 1.48 0 0 1 18.34 13.56A1.52 1.52 0 0 1 17.11 12.92L12.97 7A1.83 1.83 0 0 0 11.46 6.22C10.52 6.22 9.67 7.02 9.67 8.01V12.09C9.67 12.9 9 13.56 8.2 13.56C7.73 13.56 7.26 13.32 6.98 12.92L2.34 6.3A.19 .19 0 0 0 2 6.41V9.94C2 10.12 2.06 10.3 2.16 10.44L6.72 16.96C6.99 17.34 7.39 17.63 7.84 17.73A1.8 1.8 0 0 0 10.05 15.99V11.91C10.05 11.1 10.71 10.44 11.52 10.44H11.52A1.5 1.5 0 0 1 12.74 11.08L16.89 17A1.81 1.81 0 0 0 20.19 15.99V11.91A1.47 1.47 0 0 1 21.65 10.44H21.82A.18 .18 0 0 0 22 10.26V6.41A.18 .18 0 0 0 21.82 6.22Z" })
      }
    )
  ] });
});
export {
  IconBrandWindsurf
};

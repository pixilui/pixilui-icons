/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-biome{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-biome *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-biome .w{animation:pxi-brand-biome-w 1s}@keyframes pxi-brand-biome-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(1.06,.86)}28%{transform:scale(1.06,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:skewX(3deg) scale(.96,1.07);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:skewX(-1.5deg)}90%{transform:none}}}.pxi-brand-biome .w{transform-box:view-box;transform-origin:12px 20.5px}.pxi-brand-biome path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-biome path{fill:#60A5FA}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandBiome = forwardRef(function IconBrandBiome2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-biome", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-biome ${className}` : "pxi pxi-brand-biome",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M12 3.34L7.54 11.06A10.06 10.06 0 0 1 12.82 10.87L14.32 11.23L12.91 17.24L11.4 16.88C9.55 16.44 7.76 17.42 7.01 18.97L5.62 18.29C6.68 16.1 9.19 14.77 11.76 15.37L12.46 12.38A8.51 8.51 0 0 0 2 20.66H22Z" })
      }
    )
  ] });
});
export {
  IconBrandBiome
};

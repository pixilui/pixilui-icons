/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-openrouter{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-openrouter *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-openrouter .w{animation:pxi-brand-openrouter-w .95s}@keyframes pxi-brand-openrouter-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateX(-2.2px) scale(.9,.86);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateX(1.6px) scale(1.04,1.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateX(-.4px)}84%{transform:none}}}.pxi-brand-openrouter .w{transform-box:view-box;transform-origin:2px 12px}.pxi-brand-openrouter path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-openrouter path{fill:#94A3B8}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandOpenrouter = forwardRef(function IconBrandOpenrouter2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-openrouter", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-openrouter ${className}` : "pxi pxi-brand-openrouter",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M15.98 3.54V5.14Q15.51 5.11 15.03 5.11Q14.44 5.1 13.85 5.14C12.25 5.24 10.5 5.75 8.73 7C6.3 8.73 6.45 8.63 5.28 9.3C4.95 9.48 4.16 9.77 3.46 9.96C2.76 10.15 2 10.24 2 10.24V13.76S2.64 13.85 3.34 14.04C4.04 14.23 4.83 14.52 5.16 14.71C6.34 15.37 6.19 15.27 8.61 17C10.38 18.26 12.13 18.76 13.74 18.86C14.47 18.91 15.17 18.9 15.86 18.87V20.46L21.88 16.99L15.86 13.52V15.33C15.15 15.36 14.52 15.38 13.97 15.35C12.83 15.27 11.95 15.05 10.65 14.13C8.78 12.8 8.26 12.44 7.58 12.04C8.32 11.6 8.79 11.28 10.77 9.88C12.07 8.95 12.95 8.73 14.08 8.66C14.64 8.62 15.27 8.64 15.98 8.67V10.49L22 7.01Z" })
      }
    )
  ] });
});
export {
  IconBrandOpenrouter
};

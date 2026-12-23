/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-neon{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-neon *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-neon .w{animation:pxi-brand-neon-w 1.1s}@keyframes pxi-brand-neon-w{0%{animation-timing-function:steps(1)}8%{opacity:.15;animation-timing-function:steps(1)}16%{opacity:1;animation-timing-function:steps(1)}22%{opacity:.15;animation-timing-function:steps(1)}34%{opacity:1;animation-timing-function:steps(1)}38%{transform:scale(1);opacity:.3;animation-timing-function:steps(1)}46%{transform:scale(1);opacity:1;animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:scale(1.06);opacity:1;animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:scale(1);opacity:1}}}.pxi-brand-neon .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-neon path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-neon path{fill:#34D59A}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandNeon = forwardRef(function IconBrandNeon2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-neon", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-neon ${className}` : "pxi pxi-brand-neon",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M22 2V22L14.2 15.3V22H2V2ZM4.45 19.57H11.74V9.97L19.55 16.81V4.43L4.45 4.43Z" })
      }
    )
  ] });
});
export {
  IconBrandNeon
};

/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-npm{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-npm *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-npm .w{animation:pxi-brand-npm-w .95s}@keyframes pxi-brand-npm-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:rotate(-9deg)}34%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:rotate(0deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}61%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}72%{transform:rotate(0deg)}100%{transform:rotate(0deg)}}}.pxi-brand-npm .w{transform-box:view-box;transform-origin:2px 22px}.pxi-brand-npm path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-npm path{fill:#CB3837}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandNpm = forwardRef(function IconBrandNpm2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-npm", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-npm ${className}` : "pxi pxi-brand-npm",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M3.47 2C2.66 2 2 2.66 2 3.47V20.53C2 21.34 2.66 22 3.47 22H20.53C21.35 22 22 21.34 22 20.53V3.47C22 2.66 21.34 2 20.53 2ZM6.28 6.44L17.81 6.45L17.8 17.98H14.91L14.92 9.33H12.04L12.03 17.98H6.26Z" })
      }
    )
  ] });
});
export {
  IconBrandNpm
};

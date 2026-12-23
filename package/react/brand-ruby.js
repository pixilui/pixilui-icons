/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-ruby{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-ruby *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-ruby .a{animation:pxi-brand-ruby-a 1.05s}@keyframes pxi-brand-ruby-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translate(-1.4px,-1.4px) rotate(-8deg)}38%{transform:translate(-1.4px,-1.4px) rotate(-8deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translate(.5px,.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-ruby .b{animation:pxi-brand-ruby-b 1.05s}@keyframes pxi-brand-ruby-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translate(.9px,.9px) rotate(4deg)}38%{transform:translate(.9px,.9px) rotate(4deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translate(-.4px,-.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}}.pxi-brand-ruby .a{transform-box:view-box;transform-origin:8px 8px}.pxi-brand-ruby .b{transform-box:view-box;transform-origin:15px 15px}.pxi-brand-ruby path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-ruby path{fill:#CC342D}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandRuby = forwardRef(function IconBrandRuby2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-ruby", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-ruby ${className}` : "pxi pxi-brand-ruby",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M18.8 2.07C21.32 2.51 22.04 4.23 21.99 6.04L22 6.02L20.86 20.93L6.08 21.94H6.09C4.86 21.89 2.12 21.77 2 17.95L3.37 15.45L5.72 20.94L6.14 21.91L8.48 14.29L8.45 14.3L8.46 14.28L16.18 16.74L15.01 12.21L14.19 8.96L21.54 8.49L21.03 8.06L15.75 3.76L18.8 2.06Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M6.28 6.23C9.24 3.28 13.07 1.54 14.54 3.03C16.01 4.51 14.46 8.12 11.48 11.06C8.51 14 4.73 15.84 3.26 14.36C1.79 12.87 3.3 9.17 6.27 6.23Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandRuby
};

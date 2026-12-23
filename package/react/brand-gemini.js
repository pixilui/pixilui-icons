/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-gemini{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-gemini *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-gemini .w{animation:pxi-brand-gemini-w 1.15s}@keyframes pxi-brand-gemini-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:rotate(-24deg) scale(.4)}30%{transform:rotate(-24deg) scale(.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:rotate(98deg) scale(1.08);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-brand-gemini .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-gemini path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-gemini path{fill:#8E75B2}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandGemini = forwardRef(function IconBrandGemini2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-gemini", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-gemini ${className}` : "pxi pxi-brand-gemini",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M11.2 18.1Q12 19.93 12 22Q12 19.93 12.78 18.1Q13.58 16.27 14.93 14.93T18.1 12.8Q19.93 12 22 12Q19.93 12 18.1 11.23A10.25 10.25 0 0 1 14.93 9.07A10.25 10.25 0 0 1 12.78 5.9Q12 4.08 12 2Q12 4.08 11.2 5.9Q10.43 7.72 9.07 9.07A10.25 10.25 0 0 1 5.9 11.23Q4.08 12 2 12Q4.08 12 5.9 12.8Q7.72 13.58 9.07 14.93T11.2 18.1" })
      }
    )
  ] });
});
export {
  IconBrandGemini
};

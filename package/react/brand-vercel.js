/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-vercel{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-vercel *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-vercel .w{animation:pxi-brand-vercel-w 1.05s}@keyframes pxi-brand-vercel-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(127deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:rotate(118deg)}100%{transform:rotate(120deg)}}}.pxi-brand-vercel .w{transform-box:view-box;transform-origin:12px 14.89px}.pxi-brand-vercel path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandVercel = forwardRef(function IconBrandVercel2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-vercel", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-vercel ${className}` : "pxi pxi-brand-vercel",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M12 3.34L22 20.66H2Z" })
      }
    )
  ] });
});
export {
  IconBrandVercel
};

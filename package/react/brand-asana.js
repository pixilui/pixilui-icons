/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-asana{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-asana *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-asana .a{animation:pxi-brand-asana-a 1.05s}@keyframes pxi-brand-asana-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translate(-1.5px,-.9px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translate(.8px,.5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-asana .b{animation:pxi-brand-asana-b 1.05s}@keyframes pxi-brand-asana-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translate(1.5px,-.9px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translate(-.8px,.5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-asana .c{animation:pxi-brand-asana-c 1.05s}@keyframes pxi-brand-asana-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateY(1.7px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateY(-.9px);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-asana .g{animation:pxi-brand-asana-g 1.05s}@keyframes pxi-brand-asana-g{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:rotate(-24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}}.pxi-brand-asana .g{transform-box:view-box;transform-origin:12px 13.6px}.pxi-brand-asana path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-asana path{fill:#F06A6A}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandAsana = forwardRef(function IconBrandAsana2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-asana", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-asana ${className}` : "pxi pxi-brand-asana",
        children: /* @__PURE__ */ jsxs("g", { className: "g", children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M17.65 12.544A4.35 4.35 0 1 0 17.65 21.244A4.35 4.35 0 0 0 17.65 12.544" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M6.35 12.544A4.35 4.35 0 1 0 6.351 21.243A4.35 4.35 0 0 0 6.35 12.544" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M16.35 7.107A4.35 4.35 0 1 1 7.65 7.107A4.35 4.35 0 0 1 16.35 7.107" })
        ] })
      }
    )
  ] });
});
export {
  IconBrandAsana
};

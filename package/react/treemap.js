/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-treemap{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-treemap *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-treemap .a{animation:pxi-treemap-a .9s}@keyframes pxi-treemap-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(-3px) scale(.8,1);opacity:0}19%,22%{transform:translateX(-7px) scale(.5,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{opacity:1}54%{transform:translateX(.8px) scale(1.05,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-treemap .b{animation:pxi-treemap-b .9s}@keyframes pxi-treemap-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(-3px) scale(.8);opacity:0}19%,32%{transform:translateY(-6px) scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{opacity:1}64%{transform:translateY(.6px) scale(1.1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-treemap .c{animation:pxi-treemap-c .9s}@keyframes pxi-treemap-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(3px) scale(.8);opacity:0}19%,42%{transform:translateY(6px) scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{opacity:1}72%{transform:translateY(-.6px) scale(1.1)}92%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTreemap = forwardRef(function IconTreemap2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-treemap", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-treemap ${className}` : "pxi pxi-treemap",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3 6.5A3.5 3.5 0 0 1 6.5 3L9.5 3A3.5 3.5 0 0 1 13 6.5L13 17.5A3.5 3.5 0 0 1 9.5 21L6.5 21A3.5 3.5 0 0 1 3 17.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M15.25 5A2 2 0 0 1 17.25 3L19 3A2 2 0 0 1 21 5L21 8A2 2 0 0 1 19 10L17.25 10A2 2 0 0 1 15.25 8Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M15.25 14.25A2 2 0 0 1 17.25 12.25L19 12.25A2 2 0 0 1 21 14.25L21 19A2 2 0 0 1 19 21L17.25 21A2 2 0 0 1 15.25 19Z" })
        ]
      }
    )
  ] });
});
export {
  IconTreemap
};

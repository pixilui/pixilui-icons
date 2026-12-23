/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-infinite-scroll{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-infinite-scroll *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-infinite-scroll .b{animation:pxi-infinite-scroll-b 1s}@keyframes pxi-infinite-scroll-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(1px);opacity:1;animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateY(-8px) scale(.96,.5);opacity:0}41%{transform:translateY(9px) scale(.96,.5);opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{opacity:1}78%{transform:translateY(-1px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-infinite-scroll .a{animation:pxi-infinite-scroll-a 1s}@keyframes pxi-infinite-scroll-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateY(-3px);opacity:0}31%,44%{transform:translateY(6px);opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{opacity:1}76%{transform:translateY(-.6px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-infinite-scroll .c{animation:pxi-infinite-scroll-c 1s}@keyframes pxi-infinite-scroll-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:translateY(-7px) scale(1,1.2);opacity:1}40%{transform:translateY(-7px);opacity:0}41%,50%{transform:translateY(4px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{opacity:1}80%{transform:translateY(-.6px)}94%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconInfiniteScroll = forwardRef(function IconInfiniteScroll2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-infinite-scroll", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-infinite-scroll ${className}` : "pxi pxi-infinite-scroll",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M4 6V5.25A2.75 2.75 0 0 1 6.75 2.5H17.25A2.75 2.75 0 0 1 20 5.25V6" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M4 11.25A2.75 2.75 0 0 1 6.75 8.5L17.25 8.5A2.75 2.75 0 0 1 20 11.25L20 12.75A2.75 2.75 0 0 1 17.25 15.5L6.75 15.5A2.75 2.75 0 0 1 4 12.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M4 21.5V20.75A2.75 2.75 0 0 1 6.75 18H17.25A2.75 2.75 0 0 1 20 20.75V21.5" })
        ]
      }
    )
  ] });
});
export {
  IconInfiniteScroll
};

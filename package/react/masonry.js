/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-masonry{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-masonry *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-masonry .a{animation:pxi-masonry-a 1.05s}@keyframes pxi-masonry-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateY(-.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateY(.4px)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-masonry .b{animation:pxi-masonry-b 1.05s}@keyframes pxi-masonry-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(2px);opacity:0}17%,22%{transform:translateY(-6px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{opacity:1}42%{transform:translateY(.8px) scale(1.05,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-masonry .c{animation:pxi-masonry-c 1.05s}@keyframes pxi-masonry-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(2px);opacity:0}17%,34%{transform:translateY(-6px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{opacity:1}54%{transform:translateY(.8px) scale(1.05,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-masonry .d{animation:pxi-masonry-d 1.05s}@keyframes pxi-masonry-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(2px);opacity:0}17%,44%{transform:translateY(-5px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{opacity:1}66%{transform:translateY(.8px) scale(1.05,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMasonry = forwardRef(function IconMasonry2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-masonry", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-masonry ${className}` : "pxi pxi-masonry",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2 4.4A1.9 1.9 0 0 1 3.9 2.5L5.1 2.5A1.9 1.9 0 0 1 7 4.4L7 8.6A1.9 1.9 0 0 1 5.1 10.5L3.9 10.5A1.9 1.9 0 0 1 2 8.6Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2 14.9A1.9 1.9 0 0 1 3.9 13L5.1 13A1.9 1.9 0 0 1 7 14.9L7 19.6A1.9 1.9 0 0 1 5.1 21.5L3.9 21.5A1.9 1.9 0 0 1 2 19.6Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M9.5 4.4A1.9 1.9 0 0 1 11.4 2.5L12.6 2.5A1.9 1.9 0 0 1 14.5 4.4L14.5 12.6A1.9 1.9 0 0 1 12.6 14.5L11.4 14.5A1.9 1.9 0 0 1 9.5 12.6Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M9.5 18.9A1.9 1.9 0 0 1 11.4 17L12.6 17A1.9 1.9 0 0 1 14.5 18.9L14.5 19.6A1.9 1.9 0 0 1 12.6 21.5L11.4 21.5A1.9 1.9 0 0 1 9.5 19.6Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M17 4.4A1.9 1.9 0 0 1 18.9 2.5L20.1 2.5A1.9 1.9 0 0 1 22 4.4L22 5.1A1.9 1.9 0 0 1 20.1 7L18.9 7A1.9 1.9 0 0 1 17 5.1Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M17 11.4A1.9 1.9 0 0 1 18.9 9.5L20.1 9.5A1.9 1.9 0 0 1 22 11.4L22 19.6A1.9 1.9 0 0 1 20.1 21.5L18.9 21.5A1.9 1.9 0 0 1 17 19.6Z" })
        ]
      }
    )
  ] });
});
export {
  IconMasonry
};

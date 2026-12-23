/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-bag{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bag *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bag .b{animation:pxi-bag-b .9s}@keyframes pxi-bag-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(-1.6px) rotate(7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:translateY(-1.6px) rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateY(-1.2px) rotate(4deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}72%{transform:translateY(.5px) rotate(0deg) scale(1.02,.96);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:translateY(-.1px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bag .h{animation:pxi-bag-h .9s}@keyframes pxi-bag-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(.94,1.14)}56%{transform:scale(.94,1.14);animation-timing-function:cubic-bezier(.55,0,1,.45)}72%{transform:scale(1.03,.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:none}}}.pxi-bag .b{transform-box:view-box;transform-origin:12px 2.5px}.pxi-bag .h{transform-box:view-box;transform-origin:12px 10.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBag = forwardRef(function IconBag2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-bag", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-bag ${className}` : "pxi pxi-bag",
        children: /* @__PURE__ */ jsxs("g", { className: "b", children: [
          /* @__PURE__ */ jsx("path", { d: "M4.59 9.08A2 2 0 0 1 6.58 7.25L17.42 7.25A2 2 0 0 1 19.41 9.08L20.17 17.69A3.5 3.5 0 0 1 16.68 21.5L7.32 21.5A3.5 3.5 0 0 1 3.83 17.69Z" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M8.25 10.5V6A3.75 3.75 0 0 1 15.75 6V10.5" })
        ] })
      }
    )
  ] });
});
export {
  IconBag
};

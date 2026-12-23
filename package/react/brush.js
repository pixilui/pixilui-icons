/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-brush{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brush *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brush .b{animation:pxi-brush-b 1s}@keyframes pxi-brush-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(-1px) rotate(-26deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translate(2.4px,.6px) rotate(15deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translate(-.8px,-1.4px) rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brush .t{animation:pxi-brush-t 1s}@keyframes pxi-brush-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:skewX(18deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:skewX(-26deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:skewX(10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-brush .b{transform-box:view-box;transform-origin:8px 20px}.pxi-brush .t{transform-box:view-box;transform-origin:10.4px 14px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrush = forwardRef(function IconBrush2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brush", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brush ${className}` : "pxi pxi-brush",
        children: /* @__PURE__ */ jsxs("g", { className: "b", children: [
          /* @__PURE__ */ jsx("path", { d: "M20.6 3.4C19.8 2.6 18.7 2.7 17.9 3.4L10.4 10.3C9.3 11.3 9.3 12.7 10.3 13.7C11.3 14.7 12.7 14.7 13.7 13.6L20.6 6.1C21.3 5.3 21.4 4.2 20.6 3.4Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M9.4 13.2A3.9 3.9 0 0 0 4.5 16.9C4.5 18.7 3.6 19.8 2.6 20.4C5.8 22 11.2 21.2 11.2 16.6C11.2 16 11.1 15.4 10.9 14.8" })
        ] })
      }
    )
  ] });
});
export {
  IconBrush
};

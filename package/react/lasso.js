/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-lasso{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-lasso *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lasso .l{animation:pxi-lasso-l 1s}@keyframes pxi-lasso-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-26deg) scale(1,.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:rotate(22deg) scale(1.06,.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(-10deg) scale(.98,1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lasso .t{animation:pxi-lasso-t 1s}@keyframes pxi-lasso-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(50deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:rotate(-52deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-lasso .l{transform-box:view-box;transform-origin:12px 10px}.pxi-lasso .t{transform-box:view-box;transform-origin:8.6px 18.1px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconLasso = forwardRef(function IconLasso2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-lasso", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-lasso ${className}` : "pxi pxi-lasso",
        children: /* @__PURE__ */ jsxs("g", { className: "l", children: [
          /* @__PURE__ */ jsx("path", { d: "M7.4 15.7C4.6 14.7 2.75 12.6 2.75 10C2.75 6.2 6.9 3.25 12 3.25C17.1 3.25 21.25 6.2 21.25 10C21.25 13.8 17.1 16.75 12 16.75C11.2 16.75 10.5 16.7 9.8 16.5" }),
          /* @__PURE__ */ jsx("path", { d: "M6.45 16.4a1.75 1.75 0 1 1 3.5 0a1.75 1.75 0 1 1 -3.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M8.6 18.1C8.9 19.6 8.2 21 6.5 21.75" })
        ] })
      }
    )
  ] });
});
export {
  IconLasso
};

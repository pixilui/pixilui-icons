/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-leaf{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-leaf *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-leaf .l{animation:pxi-leaf-l 1.15s}@keyframes pxi-leaf-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(-26deg) skewX(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:rotate(20deg) skewX(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:rotate(-13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-leaf .l{transform-box:view-box;transform-origin:3.25px 20.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconLeaf = forwardRef(function IconLeaf2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-leaf", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-leaf ${className}` : "pxi pxi-leaf",
        children: /* @__PURE__ */ jsxs("g", { className: "l", children: [
          /* @__PURE__ */ jsx("path", { d: "M20.25 3.75C20.9 11.5 18.5 18.25 11.5 18.25A6.75 6.75 0 0 1 4.75 11.5C4.75 5.5 12 5.5 20.25 3.75Z" }),
          /* @__PURE__ */ jsx("path", { d: "M3.25 20.75C5.5 15.5 9 12.5 14 10.75" })
        ] })
      }
    )
  ] });
});
export {
  IconLeaf
};

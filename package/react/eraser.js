/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-eraser{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-eraser *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-eraser .e{animation:pxi-eraser-e 1s}@keyframes pxi-eraser-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateX(5px) rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateX(-2px) rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateX(4.4px) rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateX(-1.6px) rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:translateX(.4px) rotate(1deg)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-eraser .l{animation:pxi-eraser-l 1s}@keyframes pxi-eraser-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:scale(.5,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scale(.95,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:scale(.4,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:scale(1.02,1)}94%{transform:none}}}.pxi-eraser .e{transform-box:view-box;transform-origin:9px 20px}.pxi-eraser .l{transform-box:view-box;transform-origin:20.5px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconEraser = forwardRef(function IconEraser2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-eraser", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-eraser ${className}` : "pxi pxi-eraser",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "e", children: [
            /* @__PURE__ */ jsx("path", { d: "M12.48 4.27A1.8 1.8 0 0 1 15.02 4.27L19.73 8.98A1.8 1.8 0 0 1 19.73 11.52L11.6 19.65A1.2 1.2 0 0 1 10.75 20L7.9 20A1.2 1.2 0 0 1 7.05 19.65L3.41 16.01A1.4 1.4 0 0 1 3 15.02L3 14.33A1.4 1.4 0 0 1 3.41 13.34Z" }),
            /* @__PURE__ */ jsx("path", { d: "M8.25 8.5L15.5 15.75" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M7.4 20H20.5" })
        ]
      }
    )
  ] });
});
export {
  IconEraser
};

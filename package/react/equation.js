/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-equation{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-equation *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-equation .x{animation:pxi-equation-x 1s}@keyframes pxi-equation-x{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(1.4px) scale(1.06,.86);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translate(5px,-5px) rotate(180deg)}60%{transform:translate(0,.6px) rotate(360deg)}76%{transform:translateY(0) rotate(360deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-equation .n{animation:pxi-equation-n 1s}@keyframes pxi-equation-n{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:translate(-4px,5px)}64%{transform:translateY(-.6px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-equation .e{animation:pxi-equation-e 1s}@keyframes pxi-equation-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:scale(.6,1.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:scale(1.15,.9)}82%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconEquation = forwardRef(function IconEquation2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-equation", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-equation ${className}` : "pxi pxi-equation",
        children: [
          /* @__PURE__ */ jsx("path", { className: "x", d: "M2.75 8L8.75 16M8.75 8L2.75 16" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M12 10.25H15.5M12 14.25H15.5" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M18.75 9.6L20.75 8V16" })
        ]
      }
    )
  ] });
});
export {
  IconEquation
};

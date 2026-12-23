/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-confusion-matrix{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-confusion-matrix *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-confusion-matrix .a{animation:pxi-confusion-matrix-a .64s calc(var(--i)*150ms)}@keyframes pxi-confusion-matrix-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:scale(0)}30%{transform:translateY(-6px) scale(.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(.6px) scale(1.2);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:scale(.95)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-confusion-matrix .b{animation:pxi-confusion-matrix-b .56s calc(var(--i)*150ms)}@keyframes pxi-confusion-matrix-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{transform:scale(0,1)}44%{transform:scale(0,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(1.5,1)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-confusion-matrix .x{animation:pxi-confusion-matrix-x 1s}@keyframes pxi-confusion-matrix-x{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:rotate(-90deg) scale(.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(5deg)}78%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconConfusionMatrix = forwardRef(function IconConfusionMatrix2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-confusion-matrix", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-confusion-matrix ${className}` : "pxi pxi-confusion-matrix",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z" }),
          /* @__PURE__ */ jsx("path", { className: "x", d: "M12 3V21M3 12H21" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "0" }, d: "M7.2 7.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7.5 7.5L7.51 7.5" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "1" }, d: "M16.2 16.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM16.5 16.5L16.51 16.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "0" }, d: "M15.4 7.5H17.6" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "1" }, d: "M6.4 16.5H8.6" })
        ]
      }
    )
  ] });
});
export {
  IconConfusionMatrix
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-subscript{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-subscript *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-subscript .n{animation:pxi-subscript-n .9s}@keyframes pxi-subscript-n{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(5px);opacity:0}19%,30%{transform:translate(-8px,-9px) scale(1.3);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{opacity:1}52%{transform:translate(0,1.4px) scale(1.15,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:translateY(-.8px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-subscript .x{animation:pxi-subscript-x .9s}@keyframes pxi-subscript-x{0%,48%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(-2.6px) rotate(-5deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}74%{transform:translateY(.6px) scale(1.04,.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:none}}}.pxi-subscript .x{transform-box:view-box;transform-origin:7.5px 15px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSubscript = forwardRef(function IconSubscript2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-subscript", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-subscript ${className}` : "pxi pxi-subscript",
        children: [
          /* @__PURE__ */ jsx("path", { className: "x", d: "M3 5L12 15M12 5L3 15" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M16.25 15.9A2.25 2.25 0 0 1 20.6 16.6C20.6 18.2 18 19.4 16.2 21.5H20.9" })
        ]
      }
    )
  ] });
});
export {
  IconSubscript
};

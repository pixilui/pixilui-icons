/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-divide{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-divide *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-divide .a{animation:pxi-divide-a .9s}@keyframes pxi-divide-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(-1.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(12px) scale(1.3)}44%{transform:translateY(12px);animation-timing-function:cubic-bezier(.55,0,1,.45)}66%{transform:translateY(-1.4px) scale(1.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-divide .b{animation:pxi-divide-b .9s}@keyframes pxi-divide-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(1.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(-12px) scale(1.3)}44%{transform:translateY(-12px);animation-timing-function:cubic-bezier(.55,0,1,.45)}66%{transform:translateY(1.4px) scale(1.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-divide .l{animation:pxi-divide-l .9s}@keyframes pxi-divide-l{0%,18%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:scale(.55,1)}36%{transform:scale(1.08,1)}48%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(.55,1)}72%{transform:scale(1.06,1)}88%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDivide = forwardRef(function IconDivide2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-divide", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-divide ${className}` : "pxi pxi-divide",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M4 12H20" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M11.7 6a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 6L12.01 6" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M11.7 18a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 18L12.01 18" })
        ]
      }
    )
  ] });
});
export {
  IconDivide
};

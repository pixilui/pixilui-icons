/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-arrow-function{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-arrow-function *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-function .e{animation:pxi-arrow-function-e .85s}@keyframes pxi-arrow-function-e{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateX(-1px) scale(.45,.7);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateX(.6px) scale(1.2,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(.97,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-function .a{animation:pxi-arrow-function-a .85s}@keyframes pxi-arrow-function-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateX(-3.4px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateX(5px);opacity:0}41%{transform:translateX(-8px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{opacity:1}70%{transform:translateX(1.6px)}90%{transform:none}}}.pxi-arrow-function .e{transform-box:view-box;transform-origin:2.75px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconArrowFunction = forwardRef(function IconArrowFunction2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-arrow-function", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-arrow-function ${className}` : "pxi pxi-arrow-function",
        children: [
          /* @__PURE__ */ jsx("path", { className: "e", d: "M2.75 9H10.5M2.75 15H10.5" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M14.25 5.5L19.9 11.15A1.2 1.2 0 0 1 19.9 12.85L14.25 18.5" })
        ]
      }
    )
  ] });
});
export {
  IconArrowFunction
};

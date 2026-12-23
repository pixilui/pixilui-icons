/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-fold{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-fold *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fold .a{animation:pxi-fold-a .75s}@keyframes pxi-fold-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateY(-1.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translateY(2.4px) scale(1.08,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(-.6px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fold .b{animation:pxi-fold-b .75s}@keyframes pxi-fold-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateY(1.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translateY(-2.4px) scale(1.08,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(.6px)}86%{transform:none}}}.pxi-fold .a{transform-box:view-box;transform-origin:12px 8.75px}.pxi-fold .b{transform-box:view-box;transform-origin:12px 15.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFold = forwardRef(function IconFold2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-fold", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-fold ${className}` : "pxi pxi-fold",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M6.75 3.5L11.15 7.9A1.2 1.2 0 0 0 12.85 7.9L17.25 3.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M6.75 20.5L11.15 16.1A1.2 1.2 0 0 1 12.85 16.1L17.25 20.5" })
        ]
      }
    )
  ] });
});
export {
  IconFold
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-chef-hat{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-chef-hat *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chef-hat .h{animation:pxi-chef-hat-h .95s}@keyframes pxi-chef-hat-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(.94,.55)}30%{transform:scale(.94,.55);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(1.1,1.12)}68%{transform:scale(.98,.97)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chef-hat .b{animation:pxi-chef-hat-b .95s}@keyframes pxi-chef-hat-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(1.06,.9)}30%{transform:scale(1.06,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(.98,1.04)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chef-hat .l{animation:pxi-chef-hat-l .95s}@keyframes pxi-chef-hat-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(2.4px) scale(1,.4)}30%{transform:translateY(2.4px) scale(1,.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(-1px) scale(1,1.8)}74%{transform:none}}}.pxi-chef-hat .h{transform-box:view-box;transform-origin:12px 17px}.pxi-chef-hat .b{transform-box:view-box;transform-origin:12px 21.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconChefHat = forwardRef(function IconChefHat2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-chef-hat", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-chef-hat ${className}` : "pxi pxi-chef-hat",
        children: [
          /* @__PURE__ */ jsx("path", { className: "h", d: "M6.5 17V13.4A4.6 4.6 0 0 1 6.6 4.5A6 6 0 0 1 17.4 4.5A4.6 4.6 0 0 1 17.5 13.4V17" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M6.5 18.25A1.25 1.25 0 0 1 7.75 17L16.25 17A1.25 1.25 0 0 1 17.5 18.25L17.5 20A1.25 1.25 0 0 1 16.25 21.25L7.75 21.25A1.25 1.25 0 0 1 6.5 20Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M10 13V14.25M14 13V14.25" })
        ]
      }
    )
  ] });
});
export {
  IconChefHat
};

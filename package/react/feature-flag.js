/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-feature-flag{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-feature-flag *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-feature-flag .k{animation:pxi-feature-flag-k .95s}@keyframes pxi-feature-flag-k{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(-10px)}40%{transform:translateX(-10px);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:translateX(.8px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-feature-flag .f{animation:pxi-feature-flag-f .95s}@keyframes pxi-feature-flag-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(.2,1)}40%{transform:scale(.2,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:skewY(9deg) scale(1.15,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:skewY(-5deg) scale(.95,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-feature-flag .t{animation:pxi-feature-flag-t .95s}@keyframes pxi-feature-flag-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(-.8px)}40%{transform:translateX(-.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(1px)}82%{transform:none}}}.pxi-feature-flag .f{transform-box:view-box;transform-origin:6px 6.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFeatureFlag = forwardRef(function IconFeatureFlag2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-feature-flag", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-feature-flag ${className}` : "pxi pxi-feature-flag",
        children: [
          /* @__PURE__ */ jsx("path", { className: "m", d: "M6 13V2.75" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M6 3.5C8.4 2.2 10.6 2.2 13 3.5C15.2 4.7 17 4.7 19 3.9V10.2C17 11 15.2 11 13 9.8C10.6 8.5 8.4 8.5 6 9.8" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M4 18.5A3 3 0 0 1 7 15.5L17 15.5A3 3 0 0 1 20 18.5L20 18.5A3 3 0 0 1 17 21.5L7 21.5A3 3 0 0 1 4 18.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "k", d: "M16 18.5a1 1 0 1 1 2 0a1 1 0 1 1 -2 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconFeatureFlag
};

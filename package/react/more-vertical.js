/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-more-vertical{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-more-vertical *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-more-vertical .d{animation:pxi-more-vertical-d .56s calc(var(--i)*90ms)}@keyframes pxi-more-vertical-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translateX(-2.4px) scale(.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateX(1.5px) scale(1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:translateX(-.3px)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMoreVertical = forwardRef(function IconMoreVertical2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-more-vertical", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-more-vertical ${className}` : "pxi pxi-more-vertical",
        children: [
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M11 5.25a1 1 0 1 1 2 0a1 1 0 1 1 -2 0ZM11.7 5.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 5.25L12.01 5.25" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M11 12a1 1 0 1 1 2 0a1 1 0 1 1 -2 0ZM11.7 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 12L12.01 12" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "2" }, d: "M11 18.75a1 1 0 1 1 2 0a1 1 0 1 1 -2 0ZM11.7 18.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 18.75L12.01 18.75" })
        ]
      }
    )
  ] });
});
export {
  IconMoreVertical
};

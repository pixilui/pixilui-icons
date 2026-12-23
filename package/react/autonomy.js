/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-autonomy{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-autonomy *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-autonomy .k{animation:pxi-autonomy-k .75s calc(var(--i)*90ms)}@keyframes pxi-autonomy-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scaleY(1.4)}46%{transform:translateX(calc(var(--d)*6px)) scaleY(1.4);animation-timing-function:cubic-bezier(.34,1.56,.64,1)}72%{transform:translateX(calc(var(--d)*-1.2px))}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAutonomy = forwardRef(function IconAutonomy2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-autonomy", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-autonomy ${className}` : "pxi pxi-autonomy",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M3 5.5H9M15 5.5H21M3 12H11.25M16 12H21M3 18.5H7M13 18.5H21" }),
          /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "0", "--d": "1" }, d: "M9 3.25L9 7.75" }),
          /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "1", "--d": "-1" }, d: "M16 9.75L16 14.25" }),
          /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "2", "--d": "1" }, d: "M7 16.25L7 20.75" })
        ]
      }
    )
  ] });
});
export {
  IconAutonomy
};

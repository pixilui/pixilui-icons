/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-open-source{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-open-source *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-open-source .n{animation:pxi-open-source-fly .5s}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-open-source .bx{animation:pxi-open-source-box .5s}@keyframes pxi-open-source-fly{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translate(6px,-6px);opacity:0}33%{transform:translate(-5px,5px);opacity:0;animation-timing-function:cubic-bezier(.34,1.56,.64,1)}to{transform:none;opacity:1}}@keyframes pxi-open-source-box{32%{transform:scale(.92);animation-timing-function:cubic-bezier(.34,1.56,.64,1)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconOpenSource = forwardRef(function IconOpenSource2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-open-source", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-open-source ${className}` : "pxi pxi-open-source",
        children: [
          /* @__PURE__ */ jsx("path", { className: "bx", d: "M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M8.75 15.25L15 9M9.75 8.75L14.25 8.75A1 1 0 0 1 15.25 9.75L15.25 14.25" })
        ]
      }
    )
  ] });
});
export {
  IconOpenSource
};

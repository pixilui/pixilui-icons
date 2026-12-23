/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-text{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-text *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text .s{animation:pxi-draw .26s cubic-bezier(.23,1,.32,1) both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text .b{animation:pxi-draw .3s cubic-bezier(.23,1,.32,1) .2s both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text .f{animation:pxi-draw .22s cubic-bezier(.23,1,.32,1) .42s both}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}}.pxi-text .s,.pxi-text .b,.pxi-text .f{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconText = forwardRef(function IconText2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-text", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-text ${className}` : "pxi pxi-text",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", pathLength: "1", d: "M12 3.5L12 20.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", pathLength: "1", style: { "--i": "0" }, d: "M12 3.5H17A2 2 0 0 1 19 5.5V6.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", pathLength: "1", style: { "--i": "1" }, d: "M12 3.5H7A2 2 0 0 0 5 5.5V6.75" }),
          /* @__PURE__ */ jsx("path", { className: "f", pathLength: "1", d: "M9 20.5L15 20.5" })
        ]
      }
    )
  ] });
});
export {
  IconText
};

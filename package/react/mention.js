/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-mention{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-mention *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mention .t{animation:pxi-draw .6s cubic-bezier(.23,1,.32,1) both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mention .o{animation:pxi-pop0 .4s cubic-bezier(.34,1.56,.64,1) .1s both}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}@keyframes pxi-pop0{from{transform:scale(0)}}}.pxi-mention .t{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMention = forwardRef(function IconMention2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-mention", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-mention ${className}` : "pxi pxi-mention",
        children: [
          /* @__PURE__ */ jsx("path", { className: "t", pathLength: "1", d: "M15.75 8.25V13A2.75 2.75 0 0 0 21.25 13V12A9.25 9.25 0 1 0 17.5 19.45" }),
          /* @__PURE__ */ jsx("path", { className: "o", d: "M8.25 12a3.75 3.75 0 1 1 7.5 0a3.75 3.75 0 1 1 -7.5 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconMention
};

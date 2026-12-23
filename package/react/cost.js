/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cost{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cost *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cost .t{animation:pxi-cost-drop .6s}@keyframes pxi-cost-drop{0%{transform:translateY(-8px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:none;opacity:1;animation-timing-function:cubic-bezier(.23,1,.32,1)}55%{transform:translateY(.9px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cost .s{animation:pxi-cost-dip .6s}@keyframes pxi-cost-dip{40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}55%{transform:translateY(.9px)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCost = forwardRef(function IconCost2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cost", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-cost ${className}` : "pxi pxi-cost",
        children: [
          /* @__PURE__ */ jsx("path", { className: "t", d: "M9.25 11.25A6 2.25 0 1 1 21.25 11.25A6 2.25 0 1 1 9.25 11.25Z" }),
          /* @__PURE__ */ jsxs("g", { className: "s", children: [
            /* @__PURE__ */ jsx("path", { d: "M9.25 15.5A6 2.25 0 0 0 21.25 15.5" }),
            /* @__PURE__ */ jsx("path", { d: "M9.25 11.25V19.5A6 2.25 0 0 0 21.25 19.5V11.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { d: "M2.75 4.75A6 2.25 0 1 1 14.75 4.75A6 2.25 0 1 1 2.75 4.75Z" }),
          /* @__PURE__ */ jsx("path", { d: "M2.75 4.75V17A6 2.25 0 0 0 6 18.9M14.75 4.75V6.5M2.75 8.9A6 2.25 0 0 0 6 10.8M2.75 13A6 2.25 0 0 0 6 14.9" })
        ]
      }
    )
  ] });
});
export {
  IconCost
};

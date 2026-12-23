/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-diff{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-diff *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-diff .a{animation:pxi-diff-a .8s}@keyframes pxi-diff-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(-20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(200deg) scale(1.16);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:rotate(176deg)}100%{transform:rotate(180deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-diff .b{animation:pxi-diff-b .8s}@keyframes pxi-diff-b{0%,16%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateX(5px) scale(.4,1);opacity:0}37%{transform:translateX(-5px) scale(.4,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}68%{transform:translateX(.8px) scale(1.08,1)}86%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDiff = forwardRef(function IconDiff2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-diff", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-diff ${className}` : "pxi pxi-diff",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12 6.75V12.25M9.25 9.5H14.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M9.25 16.25H14.75" })
        ]
      }
    )
  ] });
});
export {
  IconDiff
};

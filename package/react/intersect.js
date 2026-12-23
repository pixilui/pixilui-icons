/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-intersect{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-intersect *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-intersect .a{animation:pxi-intersect-a .95s}@keyframes pxi-intersect-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(-2.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateX(3.25px)}60%{transform:translateX(3.25px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translateX(-.3px)}95%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-intersect .b{animation:pxi-intersect-b .95s}@keyframes pxi-intersect-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(2.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateX(-3.25px)}60%{transform:translateX(-3.25px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translateX(.3px)}95%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-intersect .m{animation:pxi-intersect-m .95s}@keyframes pxi-intersect-m{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(0)}40%{transform:scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:scale(.9)}96%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconIntersect = forwardRef(function IconIntersect2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-intersect", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-intersect ${className}` : "pxi pxi-intersect",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.5 12a6.25 6.25 0 1 1 12.5 0a6.25 6.25 0 1 1 -12.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M9 12a6.25 6.25 0 1 1 12.5 0a6.25 6.25 0 1 1 -12.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M11.7 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 12L12.01 12" })
        ]
      }
    )
  ] });
});
export {
  IconIntersect
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-golf{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-golf *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-golf .b{animation:pxi-golf-b 1.1s}@keyframes pxi-golf-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translate(-9px,-9px);animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{opacity:1;animation-timing-function:ease-in-out}50%{transform:translate(-10px,4px) scale(.4);opacity:0}51%,58%{transform:translate(1.4px,-3px) scale(1);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}66%{opacity:1}76%{transform:translateY(.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:translateY(-1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}95%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-golf .f{animation:pxi-golf-f 1.1s}@keyframes pxi-golf-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:skewY(10deg) scale(.7,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:skewY(-12deg) scale(1.08,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:skewY(8deg) scale(.85,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-golf .m{animation:pxi-golf-m 1.1s}@keyframes pxi-golf-m{0%,46%{transform:none;animation-timing-function:ease-in-out}54%{transform:rotate(-4deg);animation-timing-function:ease-in-out}62%{transform:rotate(4deg);animation-timing-function:ease-in-out}70%{transform:rotate(-2deg);animation-timing-function:ease-in-out}80%{transform:none}}}.pxi-golf .f{transform-box:view-box;transform-origin:10px 6.5px}.pxi-golf .m{transform-box:view-box;transform-origin:10px 18px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGolf = forwardRef(function IconGolf2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-golf", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-golf ${className}` : "pxi pxi-golf",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "m", children: [
            /* @__PURE__ */ jsx("path", { d: "M10 18V2.75" }),
            /* @__PURE__ */ jsx("path", { className: "f", d: "M10 3.25L18.25 6.5L10 9.75" })
          ] }),
          /* @__PURE__ */ jsx("path", { d: "M7 16.4C4.6 16.8 3 17.7 3 18.75C3 20.25 6.5 21.5 11 21.5C15.5 21.5 19 20.25 19 18.75C19 17.7 17.4 16.9 15 16.4" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M19 14a1.25 1.25 0 1 1 2.5 0a1.25 1.25 0 1 1 -2.5 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconGolf
};

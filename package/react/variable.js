/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-variable{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-variable *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-variable .x{animation:pxi-variable-x .8s}@keyframes pxi-variable-x{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:translateY(8px) rotate(40deg) scale(.7);opacity:0}25%{transform:translateY(-9px) rotate(-90deg) scale(.7);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{opacity:1}54%{transform:translateY(.8px) rotate(0deg) scale(1.1,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translateY(-.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-variable .a{animation:pxi-variable-a .8s}@keyframes pxi-variable-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(1px)}46%{transform:translateX(1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(-1.2px)}80%{transform:translateX(.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-variable .b{animation:pxi-variable-b .8s}@keyframes pxi-variable-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(-1px)}46%{transform:translateX(-1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(1.2px)}80%{transform:translateX(-.2px)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconVariable = forwardRef(function IconVariable2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-variable", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-variable ${className}` : "pxi pxi-variable",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M7 3.5C4.6 5.7 3.25 8.6 3.25 12C3.25 15.4 4.6 18.3 7 20.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M17 3.5C19.4 5.7 20.75 8.6 20.75 12C20.75 15.4 19.4 18.3 17 20.5" }),
          /* @__PURE__ */ jsx("path", { className: "x", d: "M8.75 8.75L15.25 15.25M15.25 8.75L8.75 15.25" })
        ]
      }
    )
  ] });
});
export {
  IconVariable
};

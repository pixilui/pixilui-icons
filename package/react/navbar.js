/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-navbar{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-navbar *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-navbar .o{animation:pxi-navbar-o 1.1s}@keyframes pxi-navbar-o{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:scale(1.15)}50%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-navbar .a{animation:pxi-navbar-a 1.1s}@keyframes pxi-navbar-a{0%,14%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(1.3px) scale(.8,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateY(-1.2px) scale(1.2,1)}64%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-navbar .b{animation:pxi-navbar-b 1.1s}@keyframes pxi-navbar-b{0%,30%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateY(1.3px) scale(.8,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(-1.2px) scale(1.2,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-navbar .x{animation:pxi-navbar-x 1.1s}@keyframes pxi-navbar-x{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(1px) scale(.7,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(1.04,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-navbar .y{animation:pxi-navbar-y 1.1s}@keyframes pxi-navbar-y{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:translateY(1px) scale(.6,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:scale(1.06,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-navbar .f{animation:pxi-navbar-f 1.1s}@keyframes pxi-navbar-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateY(-.5px)}64%{transform:none}}}.pxi-navbar .x{transform-box:view-box;transform-origin:5px 15.75px}.pxi-navbar .y{transform-box:view-box;transform-origin:5px 20.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconNavbar = forwardRef(function IconNavbar2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-navbar", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-navbar ${className}` : "pxi pxi-navbar",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2 7A4.25 4.25 0 0 1 6.25 2.75L17.75 2.75A4.25 4.25 0 0 1 22 7L22 7A4.25 4.25 0 0 1 17.75 11.25L6.25 11.25A4.25 4.25 0 0 1 2 7Z" }),
          /* @__PURE__ */ jsx("path", { className: "o", d: "M5.25 7a1.25 1.25 0 1 1 2.5 0a1.25 1.25 0 1 1 -2.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M11 7H13.25" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M16 7H18.25" }),
          /* @__PURE__ */ jsx("path", { className: "x", d: "M5 15.75H19" }),
          /* @__PURE__ */ jsx("path", { className: "y", d: "M5 20.5H12.5" })
        ]
      }
    )
  ] });
});
export {
  IconNavbar
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-make-shorter{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-make-shorter *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-make-shorter .a{animation:pxi-make-shorter-a .95s}@keyframes pxi-make-shorter-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(.4,1)}38%{transform:scale(.4,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1.05,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-make-shorter .b{animation:pxi-make-shorter-b .95s}@keyframes pxi-make-shorter-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1.7,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:scale(.45,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:scale(1.08,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-make-shorter .c{animation:pxi-make-shorter-c .95s}@keyframes pxi-make-shorter-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(3.2,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:scale(.4,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(1.1,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-make-shorter .u{animation:pxi-make-shorter-u .95s}@keyframes pxi-make-shorter-u{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateY(-4.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:translateY(.6px)}90%{transform:none}}}.pxi-make-shorter .a{transform-box:view-box;transform-origin:3px 4.5px}.pxi-make-shorter .b{transform-box:view-box;transform-origin:3px 9.5px}.pxi-make-shorter .c{transform-box:view-box;transform-origin:3px 14.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMakeShorter = forwardRef(function IconMakeShorter2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-make-shorter", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-make-shorter ${className}` : "pxi pxi-make-shorter",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3 4.5H21" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M3 9.5H13.5" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M3 14.5H8.5" }),
          /* @__PURE__ */ jsx("path", { className: "u", d: "M17.5 21L17.5 14.5M14.5 17L16.86 14.64A0.9 0.9 0 0 1 18.14 14.64L20.5 17" })
        ]
      }
    )
  ] });
});
export {
  IconMakeShorter
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-heading-3{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-heading-3 *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-heading-3 .a{animation:pxi-heading-3-a .9s}@keyframes pxi-heading-3-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateX(-.6px) rotate(-14deg)}28%{transform:translateX(-.6px) rotate(-14deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:rotate(4deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:rotate(-1deg)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-heading-3 .b{animation:pxi-heading-3-b .9s}@keyframes pxi-heading-3-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateX(.6px) rotate(14deg)}28%{transform:translateX(.6px) rotate(14deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:rotate(-4deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:rotate(1deg)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-heading-3 .l{animation:pxi-heading-3-l .9s}@keyframes pxi-heading-3-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,36%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}37%{opacity:1}54%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-heading-3 .n{animation:pxi-heading-3-n .9s}@keyframes pxi-heading-3-n{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:rotate(-60deg) scale(.2);opacity:0}17%,40%{transform:translateX(5px) rotate(-260deg) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}72%{transform:rotate(14deg) scale(1.18)}90%{transform:none}}}.pxi-heading-3 [pathLength]{stroke-dasharray:1}.pxi-heading-3 .a{transform-box:view-box;transform-origin:3px 19px}.pxi-heading-3 .b{transform-box:view-box;transform-origin:12px 19px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHeading3 = forwardRef(function IconHeading32({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-heading-3", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-heading-3 ${className}` : "pxi pxi-heading-3",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3 5V19" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12 5V19" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M3 12H12" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M16.1 10.5H20.75L18.4 13.6A2.7 2.7 0 1 1 16 17.7" })
        ]
      }
    )
  ] });
});
export {
  IconHeading3
};

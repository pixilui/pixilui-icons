/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-heading-2{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-heading-2 *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-heading-2 .a{animation:pxi-heading-2-a .9s}@keyframes pxi-heading-2-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateX(-.6px) rotate(-14deg)}28%{transform:translateX(-.6px) rotate(-14deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:rotate(4deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:rotate(-1deg)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-heading-2 .b{animation:pxi-heading-2-b .9s}@keyframes pxi-heading-2-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateX(.6px) rotate(14deg)}28%{transform:translateX(.6px) rotate(14deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:rotate(-4deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:rotate(1deg)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-heading-2 .l{animation:pxi-heading-2-l .9s}@keyframes pxi-heading-2-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,36%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}37%{opacity:1}54%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-heading-2 .n{animation:pxi-heading-2-n .9s}@keyframes pxi-heading-2-n{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,40%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}41%{opacity:1}82%{stroke-dashoffset:0;opacity:1}}}.pxi-heading-2 [pathLength]{stroke-dasharray:1}.pxi-heading-2 .a{transform-box:view-box;transform-origin:3px 19px}.pxi-heading-2 .b{transform-box:view-box;transform-origin:12px 19px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHeading2 = forwardRef(function IconHeading22({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-heading-2", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-heading-2 ${className}` : "pxi pxi-heading-2",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3 5V19" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12 5V19" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M3 12H12" }),
          /* @__PURE__ */ jsx("path", { className: "n", pathLength: "1", d: "M16 12.9A2.4 2.4 0 0 1 20.75 13.3C20.75 15.1 18 16.4 16 19H21" })
        ]
      }
    )
  ] });
});
export {
  IconHeading2
};

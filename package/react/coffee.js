/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-coffee{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-coffee *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-coffee .c{animation:pxi-coffee-c 1.05s}@keyframes pxi-coffee-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(-1.6px) rotate(-7deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translateY(.6px) scale(1.05,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-coffee .s{animation:pxi-coffee-s .82s calc(var(--i)*100ms)}@keyframes pxi-coffee-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateY(-3px) skewX(20deg);opacity:0}21%,24%{transform:translateY(4px) scale(1,.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{opacity:1}66%{transform:translateY(-.7px) skewX(-14deg) scale(1,1.35)}100%{transform:translateY(0) skewX(0deg) scale(1)}}}.pxi-coffee .c{transform-box:view-box;transform-origin:10.5px 20.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCoffee = forwardRef(function IconCoffee2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-coffee", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-coffee ${className}` : "pxi pxi-coffee",
        children: [
          /* @__PURE__ */ jsx("g", { className: "c", children: /* @__PURE__ */ jsx("path", { d: "M3.75 9.25H17V15.5A5 5 0 0 1 12 20.5H8.75A5 5 0 0 1 3.75 15.5ZM17 10.75H18.25A3 3 0 0 1 18.25 16.75H16.8" }) }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "0" }, d: "M7.25 6.25C6.25 5.1 8.25 4.1 7.25 2.75" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "1" }, d: "M10.5 6.25C9.5 5.1 11.5 4.1 10.5 2.75" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "2" }, d: "M13.75 6.25C12.75 5.1 14.75 4.1 13.75 2.75" })
        ]
      }
    )
  ] });
});
export {
  IconCoffee
};

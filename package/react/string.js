/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-string{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-string *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-string .t{animation:pxi-string-t 1.05s}@keyframes pxi-string-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(1px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translateY(6px);opacity:0}31%{transform:translateY(-8px) rotate(-14deg);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{opacity:1}54%{transform:translateY(.8px) rotate(3deg) scale(1.06,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(-.5px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-string .a{animation:pxi-string-a 1.05s}@keyframes pxi-string-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(-1.4px) rotate(-12deg)}48%{transform:translateX(-1.4px) rotate(-12deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateX(1.6px) rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-string .b{animation:pxi-string-b 1.05s}@keyframes pxi-string-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(1.4px) rotate(12deg)}48%{transform:translateX(1.4px) rotate(12deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateX(-1.6px) rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-string .t{transform-box:view-box;transform-origin:12px 18.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconString = forwardRef(function IconString2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-string", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-string ${className}` : "pxi pxi-string",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.5 5V9.75M6 5V9.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M18 5V9.75M21.5 5V9.75" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M7.9 14.75a3.5 3.5 0 1 1 7 0a3.5 3.5 0 1 1 -7 0ZM14.9 11V18.5" })
        ]
      }
    )
  ] });
});
export {
  IconString
};

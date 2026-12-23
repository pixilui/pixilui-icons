/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-contactless-pay{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-contactless-pay *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-contactless-pay .c{animation:pxi-contactless-pay-c .95s}@keyframes pxi-contactless-pay-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-.9px) rotate(-9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateX(3.4px) rotate(3deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateX(2px)}58%{transform:translateX(2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateX(-.2px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-contactless-pay .w{animation:pxi-contactless-pay-w .8s calc(var(--i)*90ms)}@keyframes pxi-contactless-pay-w{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(.8);opacity:0}40%{transform:translateX(-4px) scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{opacity:1}74%{transform:translateX(.7px) scale(1.1)}100%{transform:translateX(0) scale(1)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconContactlessPay = forwardRef(function IconContactlessPay2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-contactless-pay", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-contactless-pay ${className}` : "pxi pxi-contactless-pay",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M1.75 9.5A2.75 2.75 0 0 1 4.5 6.75L11 6.75A2.75 2.75 0 0 1 13.75 9.5L13.75 14.5A2.75 2.75 0 0 1 11 17.25L4.5 17.25A2.75 2.75 0 0 1 1.75 14.5ZM1.75 10.5H13.75" }),
          /* @__PURE__ */ jsx("path", { className: "w", style: { "--i": "0" }, d: "M16.21 9.29A3.9 3.9 0 0 1 16.21 14.71" }),
          /* @__PURE__ */ jsx("path", { className: "w", style: { "--i": "1" }, d: "M19.23 6.37A8.1 8.1 0 0 1 19.23 17.63" })
        ]
      }
    )
  ] });
});
export {
  IconContactlessPay
};

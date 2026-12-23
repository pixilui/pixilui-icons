/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-braces{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-braces *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-braces .d{animation:pxi-braces-d .6s calc(var(--i)*100ms)}@keyframes pxi-braces-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(-2.6px) scale(1.25);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translateY(.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-braces .a{animation:pxi-braces-a .85s}@keyframes pxi-braces-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateX(-1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateX(.4px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-braces .b{animation:pxi-braces-b .85s}@keyframes pxi-braces-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateX(1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateX(-.4px)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBraces = forwardRef(function IconBraces2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-braces", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-braces ${className}` : "pxi pxi-braces",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M9 3H8A3.25 3.25 0 0 0 4.75 6.25V9A2.75 2.75 0 0 1 2.25 12A2.75 2.75 0 0 1 4.75 15V17.75A3.25 3.25 0 0 0 8 21H9" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M15 3H16A3.25 3.25 0 0 1 19.25 6.25V9A2.75 2.75 0 0 0 21.75 12A2.75 2.75 0 0 0 19.25 15V17.75A3.25 3.25 0 0 1 16 21H15" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M8.45 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM8.75 12L8.76 12" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M11.7 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 12L12.01 12" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "2" }, d: "M14.95 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM15.25 12L15.26 12" })
        ]
      }
    )
  ] });
});
export {
  IconBraces
};

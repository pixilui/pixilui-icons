/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-repeat-one{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-repeat-one *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-repeat-one .a{animation:pxi-repeat-one-a .95s}@keyframes pxi-repeat-one-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(-1.6px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateX(6px);opacity:0}35%{transform:translateX(-7px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}68%{transform:translateX(1.2px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-repeat-one .b{animation:pxi-repeat-one-b .95s}@keyframes pxi-repeat-one-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(1.6px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateX(-6px);opacity:0}35%{transform:translateX(7px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}68%{transform:translateX(-1.2px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-repeat-one .n{animation:pxi-repeat-one-n .95s}@keyframes pxi-repeat-one-n{0%,20%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translateY(1px) scale(.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(-.8px) scale(1.19)}74%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRepeatOne = forwardRef(function IconRepeatOne2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-repeat-one", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-repeat-one ${className}` : "pxi pxi-repeat-one",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3.75 11.25V9.75A4 4 0 0 1 7.75 5.75H19.5M16.75 2.5L19.58 5.33A0.6 0.6 0 0 1 19.58 6.17L16.75 9" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M20.25 12.75L20.25 14.25A4 4 0 0 1 16.25 18.25L4.5 18.25M7.25 21.5L4.42 18.67A0.6 0.6 0 0 1 4.42 17.83L7.25 15" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M10.9 10.7L12.5 9.6V14.4" })
        ]
      }
    )
  ] });
});
export {
  IconRepeatOne
};

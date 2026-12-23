/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-letter-spacing{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-letter-spacing *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-letter-spacing .a{animation:pxi-letter-spacing-a .9s}@keyframes pxi-letter-spacing-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(2.4px) rotate(5deg)}32%{transform:translateX(2.4px) rotate(5deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateX(-1.8px) rotate(-4deg)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-letter-spacing .b{animation:pxi-letter-spacing-b .9s}@keyframes pxi-letter-spacing-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(-2.4px) rotate(-5deg)}32%{transform:translateX(-2.4px) rotate(-5deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateX(1.8px) rotate(4deg)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-letter-spacing .l{animation:pxi-letter-spacing-l .9s}@keyframes pxi-letter-spacing-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(6.5px)}32%{transform:translateX(6.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateX(-1.4px)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-letter-spacing .r{animation:pxi-letter-spacing-r .9s}@keyframes pxi-letter-spacing-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(-6.5px)}32%{transform:translateX(-6.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateX(1.4px)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-letter-spacing .m{animation:pxi-letter-spacing-m .9s}@keyframes pxi-letter-spacing-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(.2,1)}32%{transform:scale(.2,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1.16,1)}76%{transform:none}}}.pxi-letter-spacing .a{transform-box:view-box;transform-origin:7px 14px}.pxi-letter-spacing .b{transform-box:view-box;transform-origin:17px 14px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconLetterSpacing = forwardRef(function IconLetterSpacing2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-letter-spacing", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-letter-spacing ${className}` : "pxi pxi-letter-spacing",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.59 14L6.54 4.6A0.5 0.5 0 0 1 7.46 4.6L11.41 14M4.09 10.43H9.91" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12.6 3.5L16.54 12.9A0.5 0.5 0 0 0 17.46 12.9L21.4 3.5" }),
          /* @__PURE__ */ jsx("g", { className: "m", children: /* @__PURE__ */ jsx("path", { d: "M4 19.5H20" }) }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M6 17L3.66 19.13A0.5 0.5 0 0 0 3.66 19.87L6 22" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M18 17L20.34 19.13A0.5 0.5 0 0 1 20.34 19.87L18 22" })
        ]
      }
    )
  ] });
});
export {
  IconLetterSpacing
};

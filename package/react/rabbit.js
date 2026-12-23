/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-rabbit{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-rabbit *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rabbit .r{animation:pxi-rabbit-r 1.05s}@keyframes pxi-rabbit-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(1.1,.8);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateY(-1.6px) scale(.95,1.07);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateY(.4px) scale(1.08,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateY(-.6px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rabbit .a{animation:pxi-rabbit-a 1.05s}@keyframes pxi-rabbit-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(-10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:rotate(-46deg) scale(1,.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:rotate(12deg) scale(1,1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:rotate(-12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rabbit .b{animation:pxi-rabbit-b 1.05s}@keyframes pxi-rabbit-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:rotate(46deg) scale(1,.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:rotate(-12deg) scale(1,1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:rotate(12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}.pxi-rabbit .a{transform-box:view-box;transform-origin:10px 10px}.pxi-rabbit .b{transform-box:view-box;transform-origin:14px 10px}.pxi-rabbit .r{transform-box:view-box;transform-origin:12px 21.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRabbit = forwardRef(function IconRabbit2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-rabbit", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-rabbit ${className}` : "pxi pxi-rabbit",
        children: /* @__PURE__ */ jsxs("g", { className: "r", children: [
          /* @__PURE__ */ jsx("path", { d: "M12 9.75C16 9.75 19 12 19 15.5C19 19 16 21.25 12 21.25C8 21.25 5 19 5 15.5C5 12 8 9.75 12 9.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M8.75 10.3C6.6 7.5 5.9 2.75 8 2.5C10 2.25 11 6.5 11 9.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M15.25 10.3C17.4 7.5 18.1 2.75 16 2.5C14 2.25 13 6.5 13 9.75" }),
          /* @__PURE__ */ jsx("path", { d: "M8.95 14.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9.25 14.25L9.26 14.25M14.45 14.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM14.75 14.25L14.76 14.25" }),
          /* @__PURE__ */ jsx("path", { d: "M11.25 16.75H12.75L12 17.5Z" })
        ] })
      }
    )
  ] });
});
export {
  IconRabbit
};

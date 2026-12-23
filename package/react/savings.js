/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-savings{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-savings *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-savings .c{animation:pxi-savings-c .9s}@keyframes pxi-savings-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(-2.6px) scaleX(-1);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translateY(6.4px) scale(.7);opacity:1}47%,62%{transform:translateY(6.4px) scale(.3);opacity:0}63%{transform:translateY(-4px);opacity:0;animation-timing-function:cubic-bezier(.34,1.56,.64,1)}to{transform:none;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-savings .p{animation:pxi-savings-p .9s}@keyframes pxi-savings-p{0%,44%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(1.05,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(-1px) scale(.98,1.04)}86%{transform:scale(1.01,.985)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-savings .t{animation:pxi-savings-t .9s}@keyframes pxi-savings-t{0%,46%{transform:none}58%{transform:rotate(-38deg)}70%{transform:rotate(24deg)}82%{transform:rotate(-10deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-savings .e{animation:pxi-savings-e .9s}@keyframes pxi-savings-e{0%,44%{transform:none}52%,60%{transform:scale(1.5,.5)}70%{transform:none}}}.pxi-savings .p{transform-box:view-box;transform-origin:12px 21.2px}.pxi-savings .t{transform-box:view-box;transform-origin:3.6px 11.4px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSavings = forwardRef(function IconSavings2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-savings", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-savings ${className}` : "pxi pxi-savings",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "p", children: [
            /* @__PURE__ */ jsx("path", { d: "M9.4 7.6H13.4L16.6 5.5A.6 .6 0 0 1 17.5 6V8.9C18.3 9.6 18.9 10.4 19.3 11.3H20.5A1.1 1.1 0 0 1 21.6 12.4V14.9A1.1 1.1 0 0 1 20.5 16H19C18.5 16.9 17.8 17.6 17 18.2V20.1A1.1 1.1 0 0 1 15.9 21.2H14.7A1.1 1.1 0 0 1 13.6 20.1V19.3H9.9V20.1A1.1 1.1 0 0 1 8.8 21.2H7.6A1.1 1.1 0 0 1 6.5 20.1V18.2A6 6 0 0 1 9.4 7.6ZM8.75 10.6H11.5" }),
            /* @__PURE__ */ jsx("path", { className: "e", d: "M15.4 12.1a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM15.7 12.1L15.71 12.1" }),
            /* @__PURE__ */ jsx("path", { className: "t", d: "M3.6 11.4C2.4 11.4 1.6 10.5 1.8 9.3" })
          ] }),
          /* @__PURE__ */ jsx("g", { className: "c", children: /* @__PURE__ */ jsx("path", { d: "M8.35 3.4a1.75 1.75 0 1 1 3.5 0a1.75 1.75 0 1 1 -3.5 0Z" }) })
        ]
      }
    )
  ] });
});
export {
  IconSavings
};

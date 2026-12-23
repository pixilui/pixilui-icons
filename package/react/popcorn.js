/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-popcorn{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-popcorn *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-popcorn .b{animation:pxi-popcorn-b 1s}@keyframes pxi-popcorn-b{0%{animation-timing-function:ease-in-out}8%{transform:rotate(-4deg);animation-timing-function:ease-in-out}16%{transform:rotate(4deg);animation-timing-function:ease-in-out}24%{transform:scale(1.05,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:scale(.97,1.05)}60%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-popcorn .k{animation:pxi-popcorn-k 1s}@keyframes pxi-popcorn-k{0%{animation-timing-function:ease-in-out}8%{transform:translateY(1px) rotate(-4deg);animation-timing-function:ease-in-out}16%{transform:translateY(1px) rotate(4deg);animation-timing-function:ease-in-out}24%{transform:translateY(2px) scale(1.02,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateY(-2.4px) scale(1.04,1.12);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:translateY(.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-popcorn .p{animation:pxi-popcorn-p .76s calc(var(--i)*80ms)}@keyframes pxi-popcorn-p{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(0);opacity:1}26%{transform:translateY(6px) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{opacity:1}54%{transform:translateY(-1.6px) scale(1.6);animation-timing-function:cubic-bezier(.55,0,1,.45)}80%{transform:translateY(.4px) scale(1.2)}100%{transform:translateY(0) scale(1)}}}.pxi-popcorn .b{transform-box:view-box;transform-origin:12px 21.4px}.pxi-popcorn .k{transform-box:view-box;transform-origin:12px 10.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPopcorn = forwardRef(function IconPopcorn2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-popcorn", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-popcorn ${className}` : "pxi pxi-popcorn",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M5.25 10.5L7 19.4A2.5 2.5 0 0 0 9.45 21.4H14.55A2.5 2.5 0 0 0 17 19.4L18.75 10.5ZM10 10.5L10.6 21.4M14 10.5L13.4 21.4" }),
          /* @__PURE__ */ jsx("path", { className: "k", d: "M5.75 7.75A2.4 2.4 0 0 1 8 5A2.8 2.8 0 0 1 12 3.6A2.8 2.8 0 0 1 16 5A2.4 2.4 0 0 1 18.25 7.75" }),
          /* @__PURE__ */ jsx("path", { className: "p", style: { "--i": "0" }, d: "M4.7 3.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM5 3.25L5.01 3.25" }),
          /* @__PURE__ */ jsx("path", { className: "p", style: { "--i": "1" }, d: "M18.7 3.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM19 3.25L19.01 3.25" })
        ]
      }
    )
  ] });
});
export {
  IconPopcorn
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cast{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cast *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cast .b{animation:pxi-cast-b .9s}@keyframes pxi-cast-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translate(2px,-2px) scale(1.2);opacity:0}17%,40%{transform:scale(.5);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{opacity:1}68%{transform:translate(.6px,-.6px) scale(1.06)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cast .a{animation:pxi-cast-a .9s}@keyframes pxi-cast-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translate(1px,-1px);opacity:0}17%,26%{transform:scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{opacity:1}54%{transform:translate(.5px,-.5px) scale(1.08)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cast .d{animation:pxi-cast-d .9s}@keyframes pxi-cast-d{0%,14%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:scale(2.2)}46%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cast .s{animation:pxi-cast-s .9s}@keyframes pxi-cast-s{0%,56%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:translate(.6px,-.6px)}88%{transform:none}}}.pxi-cast .a{transform-box:view-box;transform-origin:2.5px 20px}.pxi-cast .b{transform-box:view-box;transform-origin:2.5px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCast = forwardRef(function IconCast2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cast", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-cast ${className}` : "pxi pxi-cast",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", d: "M2.5 8V8.25A4.25 4.25 0 0 1 6.75 4H17.25A4.25 4.25 0 0 1 21.5 8.25V15.75A4.25 4.25 0 0 1 17.25 20H15" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M2.8 19.4a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM3.1 19.4L3.11 19.4" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.5 15.75A4.25 4.25 0 0 1 6.75 20" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.5 12A8 8 0 0 1 10.5 20" })
        ]
      }
    )
  ] });
});
export {
  IconCast
};

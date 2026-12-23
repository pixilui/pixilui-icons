/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-form{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-form *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-form .t{animation:pxi-form-t 1.1s}@keyframes pxi-form-t{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(.05,1);opacity:0}22%{transform:translateY(-1px) scale(.05,1);opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}25%{opacity:1}48%{transform:translateY(-1px) scale(1.5,1)}64%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-form .b{animation:pxi-form-b 1.1s}@keyframes pxi-form-b{0%,46%{transform:translateX(-3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translate(-3px,1.4px) scale(.94,.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translate(.6px,-.6px) scale(1.03,1.06)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-form .l{animation:pxi-form-l 1.1s}@keyframes pxi-form-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateX(1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-form .f{animation:pxi-form-f 1.1s}@keyframes pxi-form-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-1px)}46%{transform:translateY(-1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:none}}}.pxi-form .t{transform-box:view-box;transform-origin:6.25px 10px}.pxi-form .b{transform-box:view-box;transform-origin:16.5px 21.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconForm = forwardRef(function IconForm2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-form", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-form ${className}` : "pxi pxi-form",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M3.25 3.5H9" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.5 9.5A2.75 2.75 0 0 1 5.25 6.75L18.75 6.75A2.75 2.75 0 0 1 21.5 9.5L21.5 10.5A2.75 2.75 0 0 1 18.75 13.25L5.25 13.25A2.75 2.75 0 0 1 2.5 10.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M6.25 10H12.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M11.5 19.15A2.4 2.4 0 0 1 13.9 16.75L19.1 16.75A2.4 2.4 0 0 1 21.5 19.15L21.5 19.35A2.4 2.4 0 0 1 19.1 21.75L13.9 21.75A2.4 2.4 0 0 1 11.5 19.35Z" })
        ]
      }
    )
  ] });
});
export {
  IconForm
};

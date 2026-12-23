/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-text-area{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-text-area *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-area .f{animation:pxi-text-area-f 1.15s}@keyframes pxi-text-area-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:scale(1,.68)}44%{transform:scale(1,.68);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1,1.05)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-area .a{animation:pxi-text-area-a 1.15s}@keyframes pxi-text-area-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(.05,1);opacity:0}22%{transform:scale(.05,1);opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}25%{opacity:1}46%{transform:scale(1)}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-area .b{animation:pxi-text-area-b 1.15s}@keyframes pxi-text-area-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(.05,1);opacity:0}48%{transform:scale(.05,1);opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}51%{opacity:1}72%{transform:scale(1.1,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-area .h{animation:pxi-text-area-h 1.15s}@keyframes pxi-text-area-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateY(-5.4px)}44%{transform:translateY(-5.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateY(1px)}84%{transform:none}}}.pxi-text-area .f{transform-box:view-box;transform-origin:12px 3.5px}.pxi-text-area .a{transform-box:view-box;transform-origin:6.75px 8.25px}.pxi-text-area .b{transform-box:view-box;transform-origin:6.75px 12.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTextArea = forwardRef(function IconTextArea2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-text-area", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-text-area ${className}` : "pxi pxi-text-area",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.5 8A4.5 4.5 0 0 1 7 3.5L17 3.5A4.5 4.5 0 0 1 21.5 8L21.5 16A4.5 4.5 0 0 1 17 20.5L7 20.5A4.5 4.5 0 0 1 2.5 16Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M6.75 8.25H17.25" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M6.75 12.25H12.5" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M17.75 13.75L14.75 16.75" })
        ]
      }
    )
  ] });
});
export {
  IconTextArea
};

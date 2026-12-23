/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-remove-background{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-remove-background *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-remove-background .f{animation:pxi-remove-background-f .95s}@keyframes pxi-remove-background-f{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:rotate(12deg) scale(1.5);opacity:0}23%,44%{transform:rotate(-12deg) scale(.6);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{opacity:1}72%{transform:rotate(2deg) scale(1.08)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-remove-background .h{animation:pxi-remove-background-h .95s}@keyframes pxi-remove-background-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(-1px) scale(1.2)}44%{transform:translateY(-1px) scale(1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-remove-background .b{animation:pxi-remove-background-b .95s}@keyframes pxi-remove-background-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(1.16)}44%{transform:scale(1.16);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:none}}}.pxi-remove-background .f{transform-box:view-box;transform-origin:12px 12px}.pxi-remove-background .b{transform-box:view-box;transform-origin:12px 18.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRemoveBackground = forwardRef(function IconRemoveBackground2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-remove-background", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-remove-background ${className}` : "pxi pxi-remove-background",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M8 3H7.5A4.5 4.5 0 0 0 3 7.5V8M16 3H16.5A4.5 4.5 0 0 1 21 7.5V8M8 21L7.5 21A4.5 4.5 0 0 1 3 16.5L3 16M16 21L16.5 21A4.5 4.5 0 0 0 21 16.5L21 16" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M9.1 9.5a2.9 2.9 0 1 1 5.8 0a2.9 2.9 0 1 1 -5.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M6.75 18.25C7 15.8 9 14.4 12 14.4C15 14.4 17 15.8 17.25 18.25" })
        ]
      }
    )
  ] });
});
export {
  IconRemoveBackground
};

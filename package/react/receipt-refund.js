/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-receipt-refund{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-receipt-refund *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-receipt-refund .l{animation:pxi-receipt-refund-l .95s}@keyframes pxi-receipt-refund-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(2.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:translateX(-4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(.8px)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-receipt-refund .r{animation:pxi-receipt-refund-r .95s}@keyframes pxi-receipt-refund-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:skewX(-5deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:skewX(13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:skewX(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:skewX(2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}}}.pxi-receipt-refund .r{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconReceiptRefund = forwardRef(function IconReceiptRefund2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-receipt-refund", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-receipt-refund ${className}` : "pxi pxi-receipt-refund",
        children: [
          /* @__PURE__ */ jsx("g", { className: "r", children: /* @__PURE__ */ jsx("path", { d: "M4.5 21.5V6.5A4 4 0 0 1 8.5 2.5H15.5A4 4 0 0 1 19.5 6.5V21.5L17 19.75L14.5 21.5L12 19.75L9.5 21.5L7 19.75Z" }) }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M8.75 9.5H13.25A2.5 2.5 0 0 1 13.25 14.5H11" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M10.75 7.25L8.78 9.14A0.5 0.5 0 0 0 8.78 9.86L10.75 11.75" })
        ]
      }
    )
  ] });
});
export {
  IconReceiptRefund
};

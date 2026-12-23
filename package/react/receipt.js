/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-receipt{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-receipt *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-receipt .r{animation:pxi-receipt-r .9s}@keyframes pxi-receipt-r{0%,6%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(1,.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:scale(1,.52)}34%{transform:scale(1,.52);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:scale(1,.76)}52%{transform:scale(1,.76);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:scale(1,1.05)}84%{transform:scale(1,.99)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-receipt .c{animation:pxi-receipt-c .9s}@keyframes pxi-receipt-c{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}7%{stroke-dashoffset:-1;opacity:1}7.1%,56%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}57%{opacity:1}72%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-receipt .b{animation:pxi-receipt-b .9s}@keyframes pxi-receipt-b{0%,2%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{stroke-dashoffset:-1;opacity:1}10.1%,38%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}39%{opacity:1}56%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-receipt .a{animation:pxi-receipt-a .9s}@keyframes pxi-receipt-a{0%,3%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,24%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}25%{opacity:1}44%{stroke-dashoffset:0;opacity:1}}}.pxi-receipt [pathLength]{stroke-dasharray:1}.pxi-receipt .r{transform-box:view-box;transform-origin:12px 2.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconReceipt = forwardRef(function IconReceipt2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-receipt", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-receipt ${className}` : "pxi pxi-receipt",
        children: [
          /* @__PURE__ */ jsx("path", { className: "r", d: "M4.5 6.25A3.75 3.75 0 0 1 8.25 2.5H15.75A3.75 3.75 0 0 1 19.5 6.25V21.5L17 19.75L14.5 21.5L12 19.75L9.5 21.5L7 19.75L4.5 21.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", pathLength: "1", d: "M8.5 7.5H15.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", pathLength: "1", d: "M8.5 11.25H15.5" }),
          /* @__PURE__ */ jsx("path", { className: "c", pathLength: "1", d: "M8.5 15H12" })
        ]
      }
    )
  ] });
});
export {
  IconReceipt
};

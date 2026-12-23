/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-invoice{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-invoice *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-invoice .a{animation:pxi-invoice-a .85s}@keyframes pxi-invoice-a{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,18%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}19%{opacity:1}40%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-invoice .b{animation:pxi-invoice-b .85s}@keyframes pxi-invoice-b{0%,5%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:-1;opacity:1}18.1%,34%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{opacity:1}52%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-invoice .t{animation:pxi-invoice-t .85s}@keyframes pxi-invoice-t{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(0);opacity:1}48%{transform:scale(2);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:scale(1.9);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}62%{transform:scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:scale(1.1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-invoice .p{animation:pxi-invoice-p .85s}@keyframes pxi-invoice-p{0%,58%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(.7px) scale(1.02,.97)}88%{transform:none}}}.pxi-invoice [pathLength]{stroke-dasharray:1}.pxi-invoice .p{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconInvoice = forwardRef(function IconInvoice2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-invoice", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-invoice ${className}` : "pxi pxi-invoice",
        children: /* @__PURE__ */ jsxs("g", { className: "p", children: [
          /* @__PURE__ */ jsx("path", { d: "M4.25 6.75A4.25 4.25 0 0 1 8.5 2.5L12.75 2.5A1.2 1.2 0 0 1 13.6 2.85L19.4 8.65A1.2 1.2 0 0 1 19.75 9.5L19.75 17.25A4.25 4.25 0 0 1 15.5 21.5L8.5 21.5A4.25 4.25 0 0 1 4.25 17.25ZM13.25 2.75L13.25 7A2 2 0 0 0 15.25 9L19.5 9" }),
          /* @__PURE__ */ jsx("path", { className: "a", pathLength: "1", d: "M8 12.5H16" }),
          /* @__PURE__ */ jsx("path", { className: "b", pathLength: "1", d: "M8 16.75H11" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M14.5 16.75H16" })
        ] })
      }
    )
  ] });
});
export {
  IconInvoice
};

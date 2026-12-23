/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-pricing-table{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-pricing-table *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pricing-table .m{animation:pxi-pricing-table-m 1.05s}@keyframes pxi-pricing-table-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(1px) scale(.94,.86)}26%{transform:translateY(1px) scale(.94,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(-1px) scale(1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pricing-table .l{animation:pxi-pricing-table-l 1.05s}@keyframes pxi-pricing-table-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(1px)}26%{transform:translateX(1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateX(-1px) scale(1,.88);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pricing-table .r{animation:pxi-pricing-table-r 1.05s}@keyframes pxi-pricing-table-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-1px)}26%{transform:translateX(-1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateX(1px) scale(1,.88);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pricing-table .k{animation:pxi-pricing-table-k 1.05s}@keyframes pxi-pricing-table-k{0%,36%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:scale(1.18)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pricing-table .p{animation:pxi-pricing-table-p 1.05s}@keyframes pxi-pricing-table-p{0%,22%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:scale(.4,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(1.2,1)}74%{transform:none}}}.pxi-pricing-table .m{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPricingTable = forwardRef(function IconPricingTable2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-pricing-table", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-pricing-table ${className}` : "pxi pxi-pricing-table",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M5.25 6H4.75A2.75 2.75 0 0 0 2 8.75V15.25A2.75 2.75 0 0 0 4.75 18H5.25" }),
          /* @__PURE__ */ jsxs("g", { className: "m", children: [
            /* @__PURE__ */ jsx("path", { d: "M7.75 5.5A3 3 0 0 1 10.75 2.5L13.25 2.5A3 3 0 0 1 16.25 5.5L16.25 18.5A3 3 0 0 1 13.25 21.5L10.75 21.5A3 3 0 0 1 7.75 18.5Z" }),
            /* @__PURE__ */ jsx("path", { className: "p", d: "M10.75 6.75H13.25" }),
            /* @__PURE__ */ jsx("path", { className: "k", d: "M9.98 14.91L11.13 16.01A0.4 0.4 0 0 0 11.71 15.98L14.02 13.18" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M18.75 6H19.25A2.75 2.75 0 0 1 22 8.75V15.25A2.75 2.75 0 0 1 19.25 18H18.75" })
        ]
      }
    )
  ] });
});
export {
  IconPricingTable
};

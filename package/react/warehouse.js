/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-warehouse{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-warehouse *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-warehouse .l{animation:pxi-warehouse-l .66s calc(var(--i)*80ms)}@keyframes pxi-warehouse-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(-3px) scale(1,.1);opacity:0}44%{transform:translateY(-3px) scale(1,.1);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{opacity:1}74%{transform:translateY(.8px)}100%{transform:translateY(0) scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-warehouse .x{animation:pxi-warehouse-x 1s}@keyframes pxi-warehouse-x{0%,16%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translateY(-2.4px) rotate(-4deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:scale(1.08,.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-warehouse .h{animation:pxi-warehouse-h 1s}@keyframes pxi-warehouse-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(1.02,.95)}32%{transform:scale(.99,1.02)}64%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:scale(1.02,.96)}88%{transform:none}}}.pxi-warehouse .x{transform-box:view-box;transform-origin:12px 21px}.pxi-warehouse .h{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconWarehouse = forwardRef(function IconWarehouse2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-warehouse", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-warehouse ${className}` : "pxi pxi-warehouse",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "h", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.5 21V8.9A2.5 2.5 0 0 1 4 6.6L11 3.2A2.4 2.4 0 0 1 13 3.2L20 6.6A2.5 2.5 0 0 1 21.5 8.9V21" }),
            /* @__PURE__ */ jsx("path", { d: "M6.5 21V10.75H17.5V21" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "0" }, d: "M9.5 13.75H14.5" }),
          /* @__PURE__ */ jsx("path", { className: "x", d: "M9.25 17.8A1.3 1.3 0 0 1 10.55 16.5L13.45 16.5A1.3 1.3 0 0 1 14.75 17.8L14.75 19.95A1.3 1.3 0 0 1 13.45 21.25L10.55 21.25A1.3 1.3 0 0 1 9.25 19.95Z" })
        ]
      }
    )
  ] });
});
export {
  IconWarehouse
};

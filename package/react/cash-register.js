/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cash-register{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cash-register *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cash-register .k{animation:pxi-cash-register-k .36s calc(var(--i)*80ms)}@keyframes pxi-cash-register-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateY(1px) scale(1.7)}100%{transform:translateY(0) scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cash-register .b{animation:pxi-cash-register-b 1s}@keyframes pxi-cash-register-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(.4px)}30%{transform:none}38%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateY(-1.4px) rotate(-2deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translateY(.2px) rotate(.5deg)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cash-register .d{animation:pxi-cash-register-d 1s}@keyframes pxi-cash-register-d{0%,36%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateY(1.6px) scale(1.12,1.06)}66%{transform:translateY(1.6px) scale(1.12,1.06);animation-timing-function:cubic-bezier(.55,0,1,.45)}80%{transform:translateY(-.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}92%{transform:none}}}.pxi-cash-register .b{transform-box:view-box;transform-origin:12px 16px}.pxi-cash-register .d{transform-box:view-box;transform-origin:12px 16px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCashRegister = forwardRef(function IconCashRegister2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cash-register", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-cash-register ${className}` : "pxi pxi-cash-register",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M5.5 10.5H18.5A1.75 1.75 0 0 1 20.2 11.9L20.9 15.75H3.1L3.8 11.9A1.75 1.75 0 0 1 5.5 10.5ZM12 10.5V7.25" }),
            /* @__PURE__ */ jsx("path", { d: "M7 4.1A1.6 1.6 0 0 1 8.6 2.5L15.4 2.5A1.6 1.6 0 0 1 17 4.1L17 5.65A1.6 1.6 0 0 1 15.4 7.25L8.6 7.25A1.6 1.6 0 0 1 7 5.65Z" }),
            /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "0" }, d: "M9.1 13.1a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9.4 13.1L9.41 13.1" }),
            /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "1" }, d: "M14.3 13.1a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM14.6 13.1L14.61 13.1" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "d", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.75 17.65A1.9 1.9 0 0 1 4.65 15.75L19.35 15.75A1.9 1.9 0 0 1 21.25 17.65L21.25 19.35A1.9 1.9 0 0 1 19.35 21.25L4.65 21.25A1.9 1.9 0 0 1 2.75 19.35Z" }),
            /* @__PURE__ */ jsx("path", { d: "M10.5 18.5H13.5" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconCashRegister
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-two-factor{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-two-factor *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-two-factor .c{animation:pxi-two-factor-c .9s}@keyframes pxi-two-factor-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(3px) scale(.7);opacity:0}19%,28%{transform:translateX(-4px) scale(.5);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{opacity:1}56%{transform:translateX(.9px) scale(1.05)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-two-factor .d{animation:pxi-two-factor-d .42s calc(var(--i)*110ms)}@keyframes pxi-two-factor-d{0%,38%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:scale(1.6)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-two-factor .t{animation:pxi-two-factor-t .9s}@keyframes pxi-two-factor-t{0%,26%{transform:none;animation-timing-function:ease-in-out}32%{transform:rotate(-3deg);animation-timing-function:ease-in-out}38%{transform:rotate(3deg);animation-timing-function:ease-in-out}44%{transform:rotate(-2deg);animation-timing-function:ease-in-out}52%{transform:none}}}.pxi-two-factor .c{transform-box:view-box;transform-origin:9.5px 9.25px}.pxi-two-factor .t{transform-box:view-box;transform-origin:9.5px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTwoFactor = forwardRef(function IconTwoFactor2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-two-factor", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-two-factor ${className}` : "pxi pxi-two-factor",
        children: [
          /* @__PURE__ */ jsx("g", { className: "t", children: /* @__PURE__ */ jsx("path", { d: "M12.25 2.5H7.5A4 4 0 0 0 3.5 6.5V17.5A4 4 0 0 0 7.5 21.5H11.5A4 4 0 0 0 15.5 17.5V15.5M8.25 18.25H10.75" }) }),
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M9.5 8.85A2.6 2.6 0 0 1 12.1 6.25L18.9 6.25A2.6 2.6 0 0 1 21.5 8.85L21.5 9.65A2.6 2.6 0 0 1 18.9 12.25L12.1 12.25A2.6 2.6 0 0 1 9.5 9.65Z" }),
            /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M12.45 9.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12.75 9.25L12.76 9.25" }),
            /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M15.2 9.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM15.5 9.25L15.51 9.25" }),
            /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "2" }, d: "M17.95 9.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM18.25 9.25L18.26 9.25" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconTwoFactor
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-power-bank{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-power-bank *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-power-bank .b{animation:pxi-power-bank-b 1s}@keyframes pxi-power-bank-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateY(3px) scale(.7);opacity:0}15%,20%{transform:translateY(-8px) scale(1.1);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}27%{opacity:1}40%{transform:translateY(.8px) scale(1.3);animation-timing-function:ease-in-out}48%{transform:scale(.88);animation-timing-function:ease-in-out}56%{transform:scale(1.14)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-power-bank .l{animation:pxi-power-bank-l .46s calc(var(--i)*110ms)}@keyframes pxi-power-bank-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(0)}62%{transform:scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:scale(1.7)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-power-bank .f{animation:pxi-power-bank-f 1s}@keyframes pxi-power-bank-f{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateY(.8px) scale(1.06,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(.99,1.02)}78%{transform:none}}}.pxi-power-bank .b{transform-box:view-box;transform-origin:12px 10.4px}.pxi-power-bank .f{transform-box:view-box;transform-origin:12px 21.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPowerBank = forwardRef(function IconPowerBank2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-power-bank", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-power-bank ${className}` : "pxi pxi-power-bank",
        children: /* @__PURE__ */ jsxs("g", { className: "f", children: [
          /* @__PURE__ */ jsx("path", { d: "M5.5 6A3.75 3.75 0 0 1 9.25 2.25L14.75 2.25A3.75 3.75 0 0 1 18.5 6L18.5 18A3.75 3.75 0 0 1 14.75 21.75L9.25 21.75A3.75 3.75 0 0 1 5.5 18Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M13.4 5.75L10.35 9.92A0.3 0.3 0 0 0 10.59 10.4L13.41 10.4A0.3 0.3 0 0 1 13.65 10.88L10.6 15" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "0" }, d: "M8.7 18.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9 18.25L9.01 18.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "1" }, d: "M11.7 18.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 18.25L12.01 18.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "2" }, d: "M14.7 18.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM15 18.25L15.01 18.25" })
        ] })
      }
    )
  ] });
});
export {
  IconPowerBank
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ethernet{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ethernet *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ethernet .f{animation:pxi-ethernet-f .9s}@keyframes pxi-ethernet-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(3px) scale(.97);animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:translateY(-1.8px) scale(1.02,.93);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(.7px)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ethernet .p{animation:pxi-ethernet-p .48s calc(var(--i)*90ms)}@keyframes pxi-ethernet-p{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{transform:scale(1,0)}54%{transform:scale(1,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:scale(1,1.5)}100%{transform:scale(1)}}}.pxi-ethernet .f{transform-box:view-box;transform-origin:12px 3px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconEthernet = forwardRef(function IconEthernet2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ethernet", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ethernet ${className}` : "pxi pxi-ethernet",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M3.5 6A3 3 0 0 1 6.5 3L17.5 3A3 3 0 0 1 20.5 6L20.5 14.9A1.6 1.6 0 0 1 18.9 16.5L17.35 16.5A0.6 0.6 0 0 0 16.75 17.1L16.75 19.6A1.4 1.4 0 0 1 15.35 21L8.65 21A1.4 1.4 0 0 1 7.25 19.6L7.25 17.1A0.6 0.6 0 0 0 6.65 16.5L5.1 16.5A1.6 1.6 0 0 1 3.5 14.9Z" }),
          /* @__PURE__ */ jsx("path", { className: "p", style: { "--i": "0" }, d: "M7.5 6.75L7.5 10" }),
          /* @__PURE__ */ jsx("path", { className: "p", style: { "--i": "1" }, d: "M10.5 6.75L10.5 10" }),
          /* @__PURE__ */ jsx("path", { className: "p", style: { "--i": "2" }, d: "M13.5 6.75L13.5 10" }),
          /* @__PURE__ */ jsx("path", { className: "p", style: { "--i": "3" }, d: "M16.5 6.75L16.5 10" })
        ]
      }
    )
  ] });
});
export {
  IconEthernet
};

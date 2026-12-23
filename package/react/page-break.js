/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-page-break{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-page-break *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-page-break .a{animation:pxi-page-break-a .95s}@keyframes pxi-page-break-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateY(2.6px)}32%{transform:translateY(2.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translate(-.6px,-2px) rotate(-11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:translateY(.3px) rotate(2deg)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-page-break .b{animation:pxi-page-break-b .95s}@keyframes pxi-page-break-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateY(-2.6px)}32%{transform:translateY(-2.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translate(.6px,2px) rotate(-11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:translateY(-.3px) rotate(2deg)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-page-break .d{animation:pxi-page-break-d .56s calc(var(--i)*80ms)}@keyframes pxi-page-break-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{transform:scale(0,1)}38%{transform:scale(0,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(1.25,1)}100%{transform:scale(1)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPageBreak = forwardRef(function IconPageBreak2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-page-break", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-page-break ${className}` : "pxi pxi-page-break",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M4.5 8.25L4.5 6A3.5 3.5 0 0 1 8 2.5L16 2.5A3.5 3.5 0 0 1 19.5 6L19.5 8.25" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M4.5 15.75L4.5 18A3.5 3.5 0 0 0 8 21.5L16 21.5A3.5 3.5 0 0 0 19.5 18L19.5 15.75" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M2.5 12L5 12" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M8 12L10.5 12" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "2" }, d: "M13.5 12L16 12" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "3" }, d: "M19 12L21.5 12" })
        ]
      }
    )
  ] });
});
export {
  IconPageBreak
};

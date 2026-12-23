/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-binary{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-binary *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-binary .d{animation:pxi-binary-d .56s calc(var(--i)*90ms)}@keyframes pxi-binary-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translateY(2.4px) scale(1,0)}31%{transform:translateY(-2.4px) scale(1,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(.4px) scale(1,1.08)}86%{transform:scale(1,.98)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBinary = forwardRef(function IconBinary2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-binary", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-binary ${className}` : "pxi pxi-binary",
        children: [
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M3.5 5.75A2.75 2.75 0 0 1 6.25 3L6.75 3A2.75 2.75 0 0 1 9.5 5.75L9.5 7.75A2.75 2.75 0 0 1 6.75 10.5L6.25 10.5A2.75 2.75 0 0 1 3.5 7.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M15.25 4.75L17.75 3V10.5" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "2" }, d: "M4.25 15.25L6.75 13.5V21" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "3" }, d: "M14.5 16.25A2.75 2.75 0 0 1 17.25 13.5L17.75 13.5A2.75 2.75 0 0 1 20.5 16.25L20.5 18.25A2.75 2.75 0 0 1 17.75 21L17.25 21A2.75 2.75 0 0 1 14.5 18.25Z" })
        ]
      }
    )
  ] });
});
export {
  IconBinary
};

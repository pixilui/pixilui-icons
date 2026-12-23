/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-framer{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-framer *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-framer .c{animation:pxi-brand-framer-c .64s calc(var(--i)*110ms)}@keyframes pxi-brand-framer-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translateY(-1.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}62%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}100%{transform:none}}}.pxi-brand-framer path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-framer path{fill:#0055FF}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandFramer = forwardRef(function IconBrandFramer2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-framer", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-framer ${className}` : "pxi pxi-brand-framer",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", style: { "--i": "2" }, d: "M5.33 2H18.67V8.67H12Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", style: { "--i": "1" }, d: "M5.33 8.67H12L18.67 15.33H5.33Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", style: { "--i": "0" }, d: "M5.33 15.33H12V22Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandFramer
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-translate{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-translate *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-translate .a{animation:pxi-translate-a .85s}@keyframes pxi-translate-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:scale(.06,1)}21%{transform:scale(.06,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(1.08,1)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-translate .b{animation:pxi-translate-b .85s}@keyframes pxi-translate-b{0%,22%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:scale(.06,1)}41%{transform:scale(.06,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:scale(1.1,1)}88%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTranslate = forwardRef(function IconTranslate2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-translate", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-translate ${className}` : "pxi pxi-translate",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.75 5.5H13.25M8 5.5V3M11 5.5C10.2 10.25 7.4 13.6 3.25 15.5M5.4 9.25C6.8 11.9 9 14 12 15.1" }),
          /* @__PURE__ */ jsx("g", { className: "b", children: /* @__PURE__ */ jsx("path", { d: "M12 21.25L15.85 12.04A0.7 0.7 0 0 1 17.15 12.04L21 21.25M13.7 17.6H19.3" }) })
        ]
      }
    )
  ] });
});
export {
  IconTranslate
};

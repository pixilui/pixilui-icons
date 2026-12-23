/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-context-full{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-context-full *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-context-full .l{animation:pxi-context-full-l .46s calc(var(--i)*110ms)}@keyframes pxi-context-full-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:scale(.2,1);opacity:0}21%,30%{transform:translateY(-9px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{opacity:1}72%{transform:translateY(.7px) scale(1.08,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}100%{transform:translateY(0) scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-context-full .o{animation:pxi-context-full-o 1s}@keyframes pxi-context-full-o{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateY(-3px);opacity:0}15%,50%{transform:translateY(-5px) rotate(0deg);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{opacity:1}70%{transform:translateY(.8px) rotate(14deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:translateY(-1.6px) rotate(-4deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}94%{transform:translateY(0) rotate(0deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-context-full .f{animation:pxi-context-full-f 1s}@keyframes pxi-context-full-f{0%,64%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:scale(1.06,.95)}90%{transform:none}}}.pxi-context-full .f{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconContextFull = forwardRef(function IconContextFull2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-context-full", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-context-full ${className}` : "pxi pxi-context-full",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M4 8.25V17.25A4.25 4.25 0 0 0 8.25 21.5H15.75A4.25 4.25 0 0 0 20 17.25V8.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "0" }, d: "M8 17.25L16 17.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "1" }, d: "M8 13.25L16 13.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "2" }, d: "M8 9.25L16 9.25" }),
          /* @__PURE__ */ jsx("path", { className: "o", d: "M7 5.4L17 3.1" })
        ]
      }
    )
  ] });
});
export {
  IconContextFull
};

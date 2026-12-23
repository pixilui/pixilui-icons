/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-wake-word{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-wake-word *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-wake-word .w{animation:pxi-wake-word-w .76s calc(var(--i)*130ms)}@keyframes pxi-wake-word-w{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateX(-2px);opacity:0}30%{transform:translateX(-2.6px) scale(1,.6);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{opacity:1}66%{transform:translateX(1px) scale(1,1.12)}100%{transform:translateX(0) scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-wake-word .e{animation:pxi-wake-word-e 1s}@keyframes pxi-wake-word-e{0%,28%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:rotate(9deg) scale(1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(-4deg)}84%{transform:none}}}.pxi-wake-word .e{transform-box:view-box;transform-origin:12px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconWakeWord = forwardRef(function IconWakeWord2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-wake-word", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-wake-word ${className}` : "pxi pxi-wake-word",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "e", children: [
            /* @__PURE__ */ jsx("path", { d: "M8.5 9.25A5.9 5.9 0 0 1 20.3 9.25C20.3 13.2 16.4 13.7 16.4 17.6A3.9 3.9 0 0 1 9.1 19.4" }),
            /* @__PURE__ */ jsx("path", { d: "M11.9 9.4A2.6 2.6 0 0 1 17 9.4C17 11.6 14 11.6 13.9 14.1" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "w", style: { "--i": "1" }, d: "M5.4 5.5C4.2 7.9 4.2 10.6 5.4 13" }),
          /* @__PURE__ */ jsx("path", { className: "w", style: { "--i": "0" }, d: "M2.6 7.6C2.2 8.7 2.2 9.8 2.6 10.9" })
        ]
      }
    )
  ] });
});
export {
  IconWakeWord
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-text{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-text *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-text .l{animation:pxi-ai-text-l .7s calc(var(--i)*130ms)}@keyframes pxi-ai-text-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{transform:translateX(3px) scale(0,1)}36%{transform:translateX(0) scale(0,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:scale(1.08,1)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-text .s{animation:pxi-ai-text-s 1.05s}@keyframes pxi-ai-text-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(.15)}44%{transform:rotate(-90deg) scale(.15);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:rotate(8deg) scale(1.14)}90%{transform:none}}}.pxi-ai-text .l{transform-box:view-box;transform-origin:3px 12px}.pxi-ai-text .s{transform-box:view-box;transform-origin:17px 16px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiText = forwardRef(function IconAiText2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-text", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-text ${className}` : "pxi pxi-ai-text",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "0" }, d: "M3 5.25H21" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "1" }, d: "M3 11.75H11.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "2" }, d: "M3 18.25H9" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M17 11.1Q17.98 15.02 21.9 16Q17.98 16.98 17 20.9Q16.02 16.98 12.1 16Q16.02 15.02 17 11.1Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiText
};

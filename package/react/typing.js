/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-typing{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-typing *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-typing .d{animation:pxi-typing-d .62s calc(var(--i)*110ms)}@keyframes pxi-typing-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translateY(-3px) scale(1.35);animation-timing-function:cubic-bezier(.55,0,1,.45)}62%{transform:translateY(.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateY(-.4px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-typing .b{animation:pxi-typing-b .86s}@keyframes pxi-typing-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(1.02,.96);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:scale(.99,1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTyping = forwardRef(function IconTyping2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-typing", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-typing ${className}` : "pxi pxi-typing",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.25 12A6 6 0 0 1 8.25 6L15.75 6A6 6 0 0 1 21.75 12L21.75 12A6 6 0 0 1 15.75 18L8.25 18A6 6 0 0 1 2.25 12Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M7.6 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7.9 12L7.91 12" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M11.7 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 12L12.01 12" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "2" }, d: "M15.8 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM16.1 12L16.11 12" })
        ]
      }
    )
  ] });
});
export {
  IconTyping
};

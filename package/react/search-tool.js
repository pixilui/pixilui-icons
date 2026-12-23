/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-search-tool{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-search-tool *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-search-tool .l{animation:pxi-search-tool-zoom .8s}@keyframes pxi-search-tool-zoom{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}25%{transform:scale(1.28)}50%{transform:translateX(-2.2px) scale(1.08);animation-timing-function:ease-in-out}75%{transform:translateX(1.8px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-search-tool .c{animation:pxi-search-tool-open .8s}@keyframes pxi-search-tool-open{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}25%{transform:translate(calc(var(--x)*1.5px),calc(var(--y)*1.5px))}60%{transform:translate(calc(var(--x)*-.7px),calc(var(--y)*-.7px));animation-timing-function:cubic-bezier(.34,1.56,.64,1)}}:is([data-working],[aria-busy=true]) .pxi-search-tool .l{animation:pxi-search-tool-sweep 1.2s ease-in-out infinite}@keyframes pxi-search-tool-sweep{25%{transform:translateX(-2px)}75%{transform:translateX(2px)}}}[data-pxi-paused] .pxi-search-tool *{animation-play-state:paused!important}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSearchTool = forwardRef(function IconSearchTool2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-search-tool", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-search-tool ${className}` : "pxi pxi-search-tool",
        children: [
          /* @__PURE__ */ jsx("g", { className: "l", children: /* @__PURE__ */ jsx("path", { d: "M7.25 11.25a4 4 0 1 1 8 0a4 4 0 1 1 -8 0ZM14.2 14.2L17 17" }) }),
          /* @__PURE__ */ jsx("path", { className: "c", style: { "--x": "1", "--y": "1" }, d: "M16 21L16.5 21A4.5 4.5 0 0 0 21 16.5L21 16" }),
          /* @__PURE__ */ jsx("path", { className: "c", style: { "--x": "-1", "--y": "1" }, d: "M8 21L7.5 21A4.5 4.5 0 0 1 3 16.5L3 16" }),
          /* @__PURE__ */ jsx("path", { className: "c", style: { "--x": "-1", "--y": "-1" }, d: "M8 3H7.5A4.5 4.5 0 0 0 3 7.5V8" }),
          /* @__PURE__ */ jsx("path", { className: "c", style: { "--x": "1", "--y": "-1" }, d: "M16 3H16.5A4.5 4.5 0 0 1 21 7.5V8" })
        ]
      }
    )
  ] });
});
export {
  IconSearchTool
};

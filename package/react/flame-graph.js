/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-flame-graph{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-flame-graph *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-flame-graph .a{animation:pxi-flame-graph-a 1.1s}@keyframes pxi-flame-graph-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:scale(.92,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:scale(1.02,1.06)}50%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-flame-graph .b{animation:pxi-flame-graph-b 1.1s}@keyframes pxi-flame-graph-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:translateY(5px) scale(1,.2);opacity:0}24%{transform:translateY(5px) scale(1,.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{opacity:1}50%{transform:translateY(-.8px) scale(1,1.1)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-flame-graph .c{animation:pxi-flame-graph-c 1.1s}@keyframes pxi-flame-graph-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:translateY(5px) scale(1,.2);opacity:0}32%{transform:translateY(5px) scale(1,.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{opacity:1}58%{transform:translateY(-1px) scale(1,1.12)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-flame-graph .d{animation:pxi-flame-graph-d 1.1s}@keyframes pxi-flame-graph-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:translateY(5px) scale(1,.2);opacity:0}44%{transform:translateY(5px) scale(1,.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{opacity:1}70%{transform:translateY(-1.2px) scale(1,1.16);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFlameGraph = forwardRef(function IconFlameGraph2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-flame-graph", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-flame-graph ${className}` : "pxi pxi-flame-graph",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2 18.3A1.8 1.8 0 0 1 3.8 16.5L20.2 16.5A1.8 1.8 0 0 1 22 18.3L22 19.7A1.8 1.8 0 0 1 20.2 21.5L3.8 21.5A1.8 1.8 0 0 1 2 19.7Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2 11.3A1.8 1.8 0 0 1 3.8 9.5L11.7 9.5A1.8 1.8 0 0 1 13.5 11.3L13.5 12.7A1.8 1.8 0 0 1 11.7 14.5L3.8 14.5A1.8 1.8 0 0 1 2 12.7Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M15.5 11.3A1.8 1.8 0 0 1 17.3 9.5L20.2 9.5A1.8 1.8 0 0 1 22 11.3L22 12.7A1.8 1.8 0 0 1 20.2 14.5L17.3 14.5A1.8 1.8 0 0 1 15.5 12.7Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M4.5 4.3A1.8 1.8 0 0 1 6.3 2.5L9.2 2.5A1.8 1.8 0 0 1 11 4.3L11 5.7A1.8 1.8 0 0 1 9.2 7.5L6.3 7.5A1.8 1.8 0 0 1 4.5 5.7Z" })
        ]
      }
    )
  ] });
});
export {
  IconFlameGraph
};

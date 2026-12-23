/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-knowledge-graph{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-knowledge-graph *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-knowledge-graph .w{animation:pxi-knowledge-graph-w .95s}@keyframes pxi-knowledge-graph-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:rotate(-16deg) scale(.92);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:rotate(24deg) scale(1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(-5deg)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-knowledge-graph .n{animation:pxi-knowledge-graph-n .42s calc(var(--i)*110ms)}@keyframes pxi-knowledge-graph-n{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:scale(1.45)}74%{transform:scale(.9)}100%{transform:scale(1)}}}.pxi-knowledge-graph .w{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconKnowledgeGraph = forwardRef(function IconKnowledgeGraph2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-knowledge-graph", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-knowledge-graph ${className}` : "pxi pxi-knowledge-graph",
        children: /* @__PURE__ */ jsxs("g", { className: "w", children: [
          /* @__PURE__ */ jsx("path", { d: "M8 7.25L15.4 5.4M6.7 9.4L9.2 15.3M12.3 16.3L17 13.6M18.4 7.7L18.6 10.2" }),
          /* @__PURE__ */ jsx("path", { className: "n", style: { "--i": "0" }, d: "M3.2 7a2.4 2.4 0 1 1 4.8 0a2.4 2.4 0 1 1 -4.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "n", style: { "--i": "1" }, d: "M15.75 5.25a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 1 1 -4.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "n", style: { "--i": "2" }, d: "M16.8 12.6a2.1 2.1 0 1 1 4.2 0a2.1 2.1 0 1 1 -4.2 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "n", style: { "--i": "3" }, d: "M7.35 17.6a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" })
        ] })
      }
    )
  ] });
});
export {
  IconKnowledgeGraph
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-decision-tree{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-decision-tree *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-decision-tree .q{animation:pxi-decision-tree-q 1.2s}@keyframes pxi-decision-tree-q{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translateX(-1px) rotate(-24deg)}28%{transform:translateX(-1px) rotate(-24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translateX(1px) rotate(114deg)}58%{transform:translateX(1px) rotate(114deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(86deg)}92%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-decision-tree .a{animation:pxi-decision-tree-a 1.2s}@keyframes pxi-decision-tree-a{0%,14%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(1.6px) scale(1.24)}40%{transform:translateY(1.6px) scale(1.24);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateY(-.3px)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-decision-tree .b{animation:pxi-decision-tree-b 1.2s}@keyframes pxi-decision-tree-b{0%,44%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(1.6px) scale(1.24)}70%{transform:translateY(1.6px) scale(1.24);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:translateY(-.3px)}98%{transform:none}}}.pxi-decision-tree .q{transform-box:view-box;transform-origin:12px 6.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDecisionTree = forwardRef(function IconDecisionTree2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-decision-tree", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-decision-tree ${className}` : "pxi pxi-decision-tree",
        children: [
          /* @__PURE__ */ jsx("path", { className: "q", d: "M11.29 2.71A1 1 0 0 1 12.71 2.71L15.79 5.79A1 1 0 0 1 15.79 7.21L12.71 10.29A1 1 0 0 1 11.29 10.29L8.21 7.21A1 1 0 0 1 8.21 5.79Z" }),
          /* @__PURE__ */ jsx("path", { d: "M12 11V13.5M5.5 17V15.75A2.25 2.25 0 0 1 7.75 13.5H16.25A2.25 2.25 0 0 1 18.5 15.75V17" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3.1 19.4a2.4 2.4 0 1 1 4.8 0a2.4 2.4 0 1 1 -4.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M16.1 19.4a2.4 2.4 0 1 1 4.8 0a2.4 2.4 0 1 1 -4.8 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconDecisionTree
};

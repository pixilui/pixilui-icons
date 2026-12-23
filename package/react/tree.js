/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-tree{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-tree *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tree .c{animation:pxi-tree-c 1.15s}@keyframes pxi-tree-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translateX(1px) skewX(18deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:translateX(-1px) skewX(-16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:skewX(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:skewX(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tree .t{animation:pxi-tree-t 1.15s}@keyframes pxi-tree-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:skewX(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:skewX(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:skewX(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}}.pxi-tree .c{transform-box:view-box;transform-origin:12px 17px}.pxi-tree .t{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTree = forwardRef(function IconTree2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-tree", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-tree ${className}` : "pxi pxi-tree",
        children: [
          /* @__PURE__ */ jsx("path", { className: "t", d: "M12 21.5V11.5M12 15.75L15 13" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M8.5 17A5 5 0 0 1 5.2 8.6A4.6 4.6 0 0 1 8.5 4.8A4.6 4.6 0 0 1 16 5A4.7 4.7 0 0 1 18.8 8.8A5 5 0 0 1 15.5 17Z" })
        ]
      }
    )
  ] });
});
export {
  IconTree
};

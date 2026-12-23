/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-palm-tree{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-palm-tree *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-palm-tree .w{animation:pxi-palm-tree-w 1.2s}@keyframes pxi-palm-tree-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:rotate(13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(-2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-palm-tree .l{animation:pxi-palm-tree-l 1.2s}@keyframes pxi-palm-tree-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:rotate(20deg) skewX(14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(-14deg) skewX(-10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(8deg) skewX(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}}.pxi-palm-tree .l{transform-box:view-box;transform-origin:12.75px 9px}.pxi-palm-tree .w{transform-box:view-box;transform-origin:12.25px 21.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPalmTree = forwardRef(function IconPalmTree2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-palm-tree", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-palm-tree ${className}` : "pxi pxi-palm-tree",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "w", children: [
            /* @__PURE__ */ jsx("path", { d: "M12.75 9C13.9 13 13.6 17 12.25 21.25" }),
            /* @__PURE__ */ jsx("g", { className: "l", children: /* @__PURE__ */ jsx("path", { d: "M12.75 9C10.5 6.5 7 6.4 3.75 9.25C7 9.6 10 9.6 12.75 9ZM12.75 9C11.8 5.75 9.6 3.75 6.25 3.5M12.75 9C12.75 5.75 14.5 3.2 17.75 2.75M12.75 9C15.5 6.4 18.5 6.6 21.25 9.75C18.2 9.9 15.4 9.8 12.75 9Z" }) })
          ] }),
          /* @__PURE__ */ jsx("path", { d: "M7 21.25H18" })
        ]
      }
    )
  ] });
});
export {
  IconPalmTree
};

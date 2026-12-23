/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-rows{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-rows *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rows .a{animation:pxi-rows-a .9s}@keyframes pxi-rows-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:scale(1,.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(1,1.28);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:scale(1,.98);animation-timing-function:cubic-bezier(.45,0,.2,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rows .b{animation:pxi-rows-b .9s}@keyframes pxi-rows-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:scale(1,1.3);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(1,.72);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:scale(1,1.02);animation-timing-function:cubic-bezier(.45,0,.2,1)}}}.pxi-rows .a{transform-box:view-box;transform-origin:12px 3px}.pxi-rows .b{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRows = forwardRef(function IconRows2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-rows", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-rows ${className}` : "pxi pxi-rows",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3.25 5.8A2.8 2.8 0 0 1 6.05 3L17.95 3A2.8 2.8 0 0 1 20.75 5.8L20.75 7.95A2.8 2.8 0 0 1 17.95 10.75L6.05 10.75A2.8 2.8 0 0 1 3.25 7.95Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M3.25 16.05A2.8 2.8 0 0 1 6.05 13.25L17.95 13.25A2.8 2.8 0 0 1 20.75 16.05L20.75 18.2A2.8 2.8 0 0 1 17.95 21L6.05 21A2.8 2.8 0 0 1 3.25 18.2Z" })
        ]
      }
    )
  ] });
});
export {
  IconRows
};

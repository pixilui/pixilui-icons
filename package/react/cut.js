/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cut{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cut *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cut .s{animation:pxi-cut-s .8s}@keyframes pxi-cut-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(.9px);animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translateY(-1.1px)}54%{transform:translateY(-.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:translateY(-1.7px);animation-timing-function:cubic-bezier(.45,0,.2,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cut .a{animation:pxi-cut-a .8s}@keyframes pxi-cut-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(15deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:rotate(-17deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}66%{transform:rotate(-17deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:rotate(1deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cut .b{animation:pxi-cut-b .8s}@keyframes pxi-cut-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-15deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:rotate(17deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}66%{transform:rotate(17deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:rotate(-1deg)}}}.pxi-cut .a{transform-box:view-box;transform-origin:12px 10px}.pxi-cut .b{transform-box:view-box;transform-origin:12px 10px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCut = forwardRef(function IconCut2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cut", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-cut ${className}` : "pxi pxi-cut",
        children: /* @__PURE__ */ jsxs("g", { className: "s", children: [
          /* @__PURE__ */ jsxs("g", { className: "a", children: [
            /* @__PURE__ */ jsx("path", { d: "M3.25 18.4a2.85 2.85 0 1 1 5.7 0a2.85 2.85 0 1 1 -5.7 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M7.75 16.05L17.1 2.75" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M15.05 18.4a2.85 2.85 0 1 1 5.7 0a2.85 2.85 0 1 1 -5.7 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M16.25 16.05L6.9 2.75" })
          ] })
        ] })
      }
    )
  ] });
});
export {
  IconCut
};

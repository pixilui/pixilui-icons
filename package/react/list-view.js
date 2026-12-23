/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-list-view{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-list-view *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-list-view .a{animation:pxi-list-view-a .85s}@keyframes pxi-list-view-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(-5px);opacity:0}19%,24%{transform:translateX(7px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{opacity:1}56%{transform:translateX(-.9px)}76%{transform:translateX(.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-list-view .b{animation:pxi-list-view-b .85s}@keyframes pxi-list-view-b{0%,6%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:translateX(-5px);opacity:0}25%,36%{transform:translateX(7px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}68%{transform:translateX(-.9px)}88%{transform:translateX(.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-list-view .l{animation:pxi-list-view-l .85s}@keyframes pxi-list-view-l{0%,30%{transform:scale(1,1)}34%{transform:scale(.5,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(1.05,1)}90%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconListView = forwardRef(function IconListView2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-list-view", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-list-view ${className}` : "pxi pxi-list-view",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "a", children: [
            /* @__PURE__ */ jsx("path", { d: "M3 5.5A2 2 0 0 1 5 3.5L7.5 3.5A2 2 0 0 1 9.5 5.5L9.5 8A2 2 0 0 1 7.5 10L5 10A2 2 0 0 1 3 8Z" }),
            /* @__PURE__ */ jsx("path", { className: "l", d: "M13 4.75L21 4.75" }),
            /* @__PURE__ */ jsx("path", { className: "l", d: "M13 8.75L17.5 8.75" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M3 16A2 2 0 0 1 5 14L7.5 14A2 2 0 0 1 9.5 16L9.5 18.5A2 2 0 0 1 7.5 20.5L5 20.5A2 2 0 0 1 3 18.5Z" }),
            /* @__PURE__ */ jsx("path", { className: "l", d: "M13 15.25L21 15.25" }),
            /* @__PURE__ */ jsx("path", { className: "l", d: "M13 19.25L17.5 19.25" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconListView
};

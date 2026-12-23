/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-auto-cut{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-auto-cut *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-auto-cut .a{animation:pxi-auto-cut-a .95s}@keyframes pxi-auto-cut-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(-17deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{transform:rotate(26deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(-15deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:rotate(26deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:rotate(-2deg)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-auto-cut .b{animation:pxi-auto-cut-b .95s}@keyframes pxi-auto-cut-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(17deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{transform:rotate(-26deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(15deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:rotate(-26deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:rotate(2deg)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-auto-cut .s{animation:pxi-auto-cut-s .95s}@keyframes pxi-auto-cut-s{0%,18%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translateX(1.8px) rotate(50deg) scale(.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translateX(-.4px) rotate(90deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateX(-.4px) rotate(90deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(2px) rotate(150deg) scale(.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translateX(-.2px) rotate(184deg)}94%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}}.pxi-auto-cut .a{transform-box:view-box;transform-origin:11.5px 12px}.pxi-auto-cut .b{transform-box:view-box;transform-origin:11.5px 12px}.pxi-auto-cut .s{transform-box:view-box;transform-origin:19.4px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAutoCut = forwardRef(function IconAutoCut2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-auto-cut", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-auto-cut ${className}` : "pxi pxi-auto-cut",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "a", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.5 6.75a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M7 8.2L16.25 16" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.5 17.25a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M7 15.8L16.25 8" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M19.4 9Q20 11.4 22.4 12Q20 12.6 19.4 15Q18.8 12.6 16.4 12Q18.8 11.4 19.4 9Z" })
        ]
      }
    )
  ] });
});
export {
  IconAutoCut
};

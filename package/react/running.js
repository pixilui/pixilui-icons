/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-running{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-running *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-running .r{animation:pxi-running-r 1.05s}@keyframes pxi-running-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateX(-1.6px) rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(1px,-2px) rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:translateY(.8px) rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translate(1.2px,-1.8px) rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translateY(.6px) rotate(2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-running .a{animation:pxi-running-a 1.05s}@keyframes pxi-running-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(60deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:rotate(-46deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:rotate(56deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(-20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-running .b{animation:pxi-running-b 1.05s}@keyframes pxi-running-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(52deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:rotate(-46deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:rotate(50deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(-20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-running .c{animation:pxi-running-c 1.05s}@keyframes pxi-running-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(-50deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:rotate(44deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:rotate(-46deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-running .r{transform-box:view-box;transform-origin:11px 21px}.pxi-running .a{transform-box:view-box;transform-origin:13px 8.1px}.pxi-running .b{transform-box:view-box;transform-origin:10.4px 13.6px}.pxi-running .c{transform-box:view-box;transform-origin:9.6px 15.4px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRunning = forwardRef(function IconRunning2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-running", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-running ${className}` : "pxi pxi-running",
        children: /* @__PURE__ */ jsxs("g", { className: "r", children: [
          /* @__PURE__ */ jsx("path", { d: "M13.6 4.4a2 2 0 1 1 4 0a2 2 0 1 1 -4 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M6 9.75L9 7.5L13 8.1L10.4 13.6" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M13 8.1L15.4 11.25H18.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M10.4 13.6L14 15.75L13 21" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M9.6 15.4L8.6 17.5H4.5" })
        ] })
      }
    )
  ] });
});
export {
  IconRunning
};
